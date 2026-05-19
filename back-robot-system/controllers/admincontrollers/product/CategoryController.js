// controllers/CategoryController.js
const CategoryService = require('../../../services/adminservices/product/CategoryService');

const CategoryController = {
  // 获取列表
  async list(req, res) {
    try {
      const list = await CategoryService.getList();
      res.json({ code: 200, data: list, message: '获取成功' });
    } catch (err) {
      res.status(500).json({ code: 500, message: err.message });
    }
  },

  // 添加分类
  async add(req, res) {
    try {
      const { categoryId, name } = req.body;
      if (!categoryId || !name) {
        return res.status(400).json({ code: 400, message: '分类ID和名称不能为空' });
      }
      const result = await CategoryService.add({ categoryId, name });
      res.json({ code: 200, data: result, message: '添加成功' });
    } catch (err) {
      res.status(400).json({ code: 400, message: err.message });
    }
  },

  // 编辑分类
  async update(req, res) {
    try {
      const { id } = req.params;
      const { categoryId, name } = req.body;
      if (!id || !categoryId || !name) {
        return res.status(400).json({ code: 400, message: '参数不完整' });
      }
      const result = await CategoryService.update(id, { categoryId, name });
      res.json({ code: 200, data: result, message: '编辑成功' });
    } catch (err) {
      res.status(400).json({ code: 400, message: err.message });
    }
  },

  // 删除分类
  async delete(req, res) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ code: 400, message: '缺少分类ID' });
      }
      await CategoryService.delete(id);
      res.json({ code: 200, message: '删除成功' });
    } catch (err) {
      res.status(500).json({ code: 500, message: err.message });
    }
  }
};

module.exports = CategoryController;