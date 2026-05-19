// services/CategoryService.js
const Category = require('../../../models/productmodels/Category');

const CategoryService = {
  // 1. 获取分类列表（按分类ID排序）
  async getList() {
    // 按 categoryId 升序排序，和你界面的规则一致
    return await Category.find().sort({ categoryId: 1 });
  },

  // 2. 添加分类
  async add({ categoryId, name }) {
    // 检查分类ID是否已存在
    const exist = await Category.findOne({ categoryId });
    if (exist) {
      throw new Error('该分类ID已存在');
    }
    const category = new Category({ categoryId, name });
    return await category.save();
  },

  // 3. 编辑分类
  async update(id, { categoryId, name }) {
    // 检查新的分类ID是否和其他重复（排除自己）
    const exist = await Category.findOne({
      categoryId,
      _id: { $ne: id }
    });
    if (exist) {
      throw new Error('该分类ID已被其他分类使用');
    }
    return await Category.findByIdAndUpdate(
      id,
      { categoryId, name, updatedAt: Date.now() },
      { new: true } // 返回更新后的文档
    );
  },

  // 4. 删除分类
  async delete(id) {
    return await Category.findByIdAndDelete(id);
  }
};

module.exports = CategoryService;