const express = require('express');
const router = express.Router();
const ProductController = require('../../../controllers/admincontrollers/product/ProductController');

// 商品接口
router.get('/api/product/list', ProductController.list);
router.post('/api/product/add', ProductController.add);
router.put('/api/product/update/:id', ProductController.update);
router.delete('/api/product/delete/:id', ProductController.delete);

module.exports = router;