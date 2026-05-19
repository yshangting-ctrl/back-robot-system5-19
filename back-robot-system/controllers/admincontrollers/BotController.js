const { BotConfig, BotMenu } = require('../../models/BotConfig')
const { restartBot, validateToken, loadMenu } = require('../../services/adminservices/BotService');

// 获取机器人配置
exports.getBotConfig = async (req, res) => {
  try {
    const config = await BotConfig.findOne() || {};
    res.json({ code: 200, data: config });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};

// 保存配置
exports.saveBotConfig = async (req, res) => {
  try {
    const { botToken, botName, welcomeText, status } = req.body;
    await BotConfig.findOneAndUpdate({}, {
      botToken, botName, welcomeText, status
    }, { upsert: true });

    await restartBot();
    res.json({ code: 200, message: '保存成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};

// 重启机器人
exports.restartBot = async (req, res) => {
  try {
    await restartBot();
    res.json({ code: 200, message: '重启成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};

// 获取菜单
exports.getMenuList = async (req, res) => {
  try {
    const list = await BotMenu.find().sort({ page: 1, sort: 1 });
    res.json({ code: 200, data: list });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};

// 添加菜单
exports.addMenu = async (req, res) => {
  try {
    await BotMenu.create(req.body);
    await loadMenu();
    res.json({ code: 200, message: '添加成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};

// 修改菜单
exports.updateMenu = async (req, res) => {
  try {
    await BotMenu.findByIdAndUpdate(req.params.id, req.body);
    await loadMenu();
    res.json({ code: 200, message: '修改成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};

// 删除菜单
exports.deleteMenu = async (req, res) => {
  try {
    await BotMenu.findByIdAndDelete(req.params.id);
    await loadMenu();
    res.json({ code: 200, message: '删除成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};

// 排序
exports.sortMenu = async (req, res) => {
  try {
    const { list } = req.body;
    for (let item of list) {
      await BotMenu.findByIdAndUpdate(item._id, { sort: item.sort });
    }
    await loadMenu();
    res.json({ code: 200, message: '排序成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
};