const ProductService = require('../../../services/adminservices/product/ProductService');

const ProductController = {
  // 商品列表
  async list(req, res) {
    try {
      const { categoryId } = req.query;
      const list = await ProductService.getList({ categoryId });
      res.json({ code: 200, data: list });
    } catch (err) {
      res.status(500).json({ code: 500, message: err.message });
    }
  },

  // 添加商品
  async add(req, res) {
    try {
      const data = req.body;
      const result = await ProductService.add(data);
      res.json({ code: 200, data: result, message: '添加成功' });
    } catch (err) {
      res.status(400).json({ code: 400, message: err.message });
    }
  },

  // 编辑商品
  async update(req, res) {
    try {
      const { id } = req.params;
      const data = req.body;
      const result = await ProductService.update(id, data);
      res.json({ code: 200, data: result, message: '更新成功' });
    } catch (err) {
      res.status(400).json({ code: 400, message: err.message });
    }
  },

  // 删除商品
  async delete(req, res) {
    try {
      const { id } = req.params;
      await ProductService.delete(id);
      res.json({ code: 200, message: '删除成功' });
    } catch (err) {
      res.status(500).json({ code: 500, message: err.message });
    }
  },

  // ========== 新增：切换商品状态（启用/禁用 1=启用 0=禁用） ==========
  async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      await ProductService.updateStatus(id, status);
      res.json({ code: 200, message: '状态更新成功' });
    } catch (err) {
      res.status(500).json({ code: 500, message: err.message });
    }
  }
};

module.exports = ProductController;