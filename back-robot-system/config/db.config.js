const mongoose = require('mongoose');

// 只保留这一句干净的连接，什么多余参数都不要！
mongoose.connect('mongodb://127.0.0.1:27017/robot')
  .then(() => console.log('✅ MongoDB 连接成功！'))
  .catch(err => console.log('连接失败：', err));

// 关闭缓冲，避免超时
mongoose.set('bufferCommands', false);