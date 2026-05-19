var express = require('express');
var router = express.Router();
const UserController = require('../../controllers/admincontrollers/UserController');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

// 登录接口（写在这里）
router.post('/api/login', UserController.login);

// 必须导出 router！！！
module.exports = router;