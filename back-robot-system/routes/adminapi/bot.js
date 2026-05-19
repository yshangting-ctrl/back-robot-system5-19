const express = require('express');
const router = express.Router();
const ctrl = require('../../controllers/admincontrollers/BotController');

// 机器人核心配置
router.get('/api/admin/bot/config', ctrl.getBotConfig);
router.post('/api/admin/bot/config', ctrl.saveBotConfig);
router.post('/api/admin/bot/restart', ctrl.restartBot);

// 菜单管理
router.get('/api/admin/bot/menu', ctrl.getMenuList);
router.post('/api/admin/bot/menu', ctrl.addMenu);
router.put('/api/admin/bot/menu/:id', ctrl.updateMenu);
router.delete('/api/admin/bot/menu/:id', ctrl.deleteMenu);
router.post('/api/admin/bot/menu/sort', ctrl.sortMenu);

module.exports = router;