const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // 关联分类ID
  categoryId: {
    type: Number,
    required: true,
    index: true
  },
  // 分类名称（冗余存储，方便查询）
  categoryName: {
    type: String,
    required: true
  },
  // 商品名称
  name: {
    type: String,
    required: true
  },
  // 商品描述
  description: {
    type: String,
    default: ''
  },
  // 单价
  price: {
    type: Number,
    required: true
  },
  // 批发价/群价
  wholesalePrice: {
    type: Number,
    default: null
  },
  // 库存
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  // 发货方式：文本/人工/文件
  deliveryType: {
    type: String,
    required: true,
    enum: ['文本', '人工', '文件']
  },
  // 状态 1=启用 0=禁用
  status: {
    type: Number,
    default: 1,
    enum: [1, 0]
  },
  // 卡密
  keyTotal: { type: Number, default: 0 },
  keyUsed: { type: Number, default: 0 },
  // 文件
  fileTotal: { type: Number, default: 0 },
  fileUsed: { type: Number, default: 0 },
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);