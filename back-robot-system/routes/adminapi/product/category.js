// routes/category.js
const express = require('express');
const router = express.Router();
const CategoryController = require('../../../controllers/admincontrollers/product/CategoryController');

// 获取列表
router.get('/api/category/list', CategoryController.list);
// 添加分类
router.post('/api/category/add', CategoryController.add);
// 编辑分类
router.put('api/category/update/:id', CategoryController.update);
// 删除分类
router.delete('api/category/delete/:id', CategoryController.delete);

module.exports = router;