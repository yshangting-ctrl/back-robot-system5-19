const mongoose = require('mongoose');

// 1. 机器人核心配置（Token/状态/代理/欢迎语）
const botConfigSchema = new mongoose.Schema({
  botToken: { type: String, required: true, unique: true }, // 机器人Token
  botName: { type: String, default: '我的TG机器人' }, // 机器人名称
  welcomeText: { type: String, default: '欢迎使用机器人，请选择功能：' }, // 欢迎语
  status: { type: Number, default: 1, enum: [1, 0] }, // 1启用 0禁用
  proxyUrl: { type: String, default: 'http://127.0.0.1:7892' }, // 代理地址（固定）
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// 2. 菜单按钮（关联点击事件）
const botMenuSchema = new mongoose.Schema({
  buttonText: { type: String, required: true }, // 按钮文字（如：直登|协议）
  page: { type: Number, default: 1 }, // 页码（1/2/3）
  sort: { type: Number, default: 0 }, // 排序
  eventType: { type: String, default: 'text', enum: ['text', 'link', 'callback'] }, // 点击事件类型
  eventContent: { type: String, default: '' }, // 事件内容（文字/链接）
  isShow: { type: Number, default: 1, enum: [1, 0] } // 是否显示
});

module.exports = {
  BotConfig: mongoose.model('BotConfig', botConfigSchema),
  BotMenu: mongoose.model('BotMenu', botMenuSchema)
};