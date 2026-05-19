// models/Category.js
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  // 分类ID（你界面里的“分类ID”字段，数字类型，用于排序和唯一标识）
  categoryId: {
    type: Number,
    required: true,
    unique: true, // 保证分类ID唯一
    index: true   // 建立索引，方便排序查询
  },
  // 分类名称
  name: {
    type: String,
    required: true,
    trim: true,   // 自动去除前后空格
    maxlength: 50 // 限制名称长度
  },
  // 创建时间（自动生成）
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  // 可选：更新时间（如果需要编辑功能）
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  // 配置：自动更新 updatedAt
  timestamps: true
});

// 导出模型，模型名是 Category，集合名会自动转为 categories
module.exports = mongoose.model('Category', categorySchema);