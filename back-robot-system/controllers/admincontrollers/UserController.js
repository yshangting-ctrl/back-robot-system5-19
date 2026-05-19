const UserService = require('../../services/adminservices/UserService');

const UserController = {
    login:async (req, res) => {
      var result =  await UserService.login(req.body);
        if(result.length===0){
            res.status(400).json({
                code: 400,
                msg: '账号或密码错误'
            });
        }else{
            res.json({
                code: 200,
                msg: '登录成功',
                token: 'TOKEN_123456'
            })
        }
    }
};

module.exports = UserController;
