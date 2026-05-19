const { Bot } = require('grammy');
const { HttpsProxyAgent } = require('https-proxy-agent');
const { BotConfig, BotMenu } = require('../../models/BotConfig');

let botInstance = null;
let currentConfig = {};
let menuMap = {};

// 加载菜单
const loadMenu = async () => {
  try {
    const menuList = await BotMenu.find({ isShow: 1 }).sort({ page: 1, sort: 1 });
    menuMap = {};
    menuList.forEach(item => {
      const page = item.page || 1;
      if (!menuMap[page]) menuMap[page] = [];
      menuMap[page].push({
        text: item.buttonText,
        eventType: item.eventType,
        eventContent: item.eventContent
      });
    });
    console.log("✅ 菜单加载完成，共", menuList.length, "个按钮");
  } catch (e) {
    console.error("❌ 菜单加载失败", e.message);
  }
};

// 生成键盘
const generateKeyboard = (page = 1) => {
  const keyboard = [];
  const buttons = menuMap[page] || [];

  // 双列布局
  for (let i = 0; i < buttons.length; i += 2) {
    const row = [{ text: buttons[i].text }];
    if (buttons[i + 1]) row.push({ text: buttons[i + 1].text });
    keyboard.push(row);
  }

  // 分页
  const nav = [];
  if (page > 1) nav.push({ text: "⬅️ 上一页" });
  if (menuMap[page + 1]) nav.push({ text: "➡️ 下一页" });
  if (nav.length) keyboard.push(nav);

  return {
    reply_markup: {
      keyboard,
      resize_keyboard: true,
    },
  };
};

// 绑定所有按钮事件
const bindEvents = (bot) => {
  // 分页
  bot.hears("⬅️ 上一页", async (ctx) => {
    await ctx.reply("📋 菜单", generateKeyboard(1));
  });
  bot.hears("➡️ 下一页", async (ctx) => {
    await ctx.reply("📋 菜单", generateKeyboard(2));
  });

  // 所有菜单按钮
  Object.values(menuMap).forEach((pageBtns) => {
    pageBtns.forEach((btn) => {
      bot.hears(btn.text, async (ctx) => {
        try {
          if (btn.eventType === "text") {
            await ctx.reply(btn.eventContent);
          } else if (btn.eventType === "link") {
            await ctx.reply(`🔗 ${btn.eventContent}`);
          } else if (btn.eventType === "callback") {
            await ctx.reply("⚙️ 功能：" + btn.eventContent);
          }
        } catch (e) {}
      });
    });
  });
};

// 导出加载菜单函数
exports.loadMenu = loadMenu;

// ======================
// 启动机器人
// ======================
exports.restartBot = async () => {
  try {
    if (botInstance) {
      try { await botInstance.stop(); } catch {}
      botInstance = null;
    }

    const config = await BotConfig.findOne();
    if (!config || !config.botToken) {
      console.log("⚠️ 未设置机器人Token");
      return;
    }
    currentConfig = config;

    await loadMenu();

    // 代理
    const proxy = config.proxyUrl || "http://127.0.0.1:7892";
    const agent = new HttpsProxyAgent(proxy);

    console.log("🔧 使用代理:", proxy);

    // ============================
    // ✅ 正确：grammy v1 代理写法（你现在的版本）
    // ============================
    const bot = new Bot(config.botToken, {
      client: {
        baseFetchConfig: {
          agent: agent,
        },
      },
    });

    // 测试连接
    try {
      const botInfo = await bot.api.getMe();
      console.log("✅ 成功连接到Telegram API，机器人信息:", botInfo.username);
    } catch (err) {
      console.error("❌ 无法连接到Telegram API:", err.message);
      console.error("请检查：1. Bot Token 是否正确 2. 代理是否开启 3. 代理端口是否为 7892");
      return;
    }

    // /start
    bot.command("start", async (ctx) => {
      console.log("📨 收到 /start 命令，用户ID:", ctx.from?.id);
      try {
        await ctx.reply(
          config.welcomeText || "👋 欢迎使用机器人",
          generateKeyboard(1)
        );
        console.log("✅ 已发送欢迎消息和菜单");
      } catch (err) {
        console.error("❌ 发送消息失败:", err.message);
      }
    });

    // 绑定按钮
    bindEvents(bot);

    // 监听所有消息用于调试
    bot.on("message:text", async (ctx) => {
      console.log("📨 收到文本消息:", ctx.message.text);
    });

    // 错误处理
    bot.catch((err) => {
      console.error("❌ Bot错误:", err);
    });

    // 启动
    bot.start();
    botInstance = bot;

    console.log(`✅ 机器人【${config.botName}】启动成功！`);

  } catch (err) {
    console.error("❌ 机器人启动失败：", err.message);
    console.error("详细错误:", err);
  }
};