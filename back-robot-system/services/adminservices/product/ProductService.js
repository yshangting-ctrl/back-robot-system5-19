const Product = require('../../../models/productmodels/Product');

const ProductService = {
  // 获取商品列表（支持按分类筛选）
  async getList({ categoryId } = {}) {
    const filter = {};
    if (categoryId !== undefined) filter.categoryId = categoryId;

    return await Product.find(filter).sort({ createdAt: -1 });
  },

  // 添加商品
  async add(data) {
    const product = new Product(data);
    return await product.save();
  },

  // 编辑商品
  async update(id, data) {
    return await Product.findByIdAndUpdate(id, data, { new: true });
  },

  // 删除商品
  async delete(id) {
    return await Product.findByIdAndDelete(id);
  },

  // ========== 新增：修改商品状态（启用/禁用） ==========
  async updateStatus(id, status) {
    return await Product.findByIdAndUpdate(id, { status }, { new: true });
  }
};

module.exports = ProductService;