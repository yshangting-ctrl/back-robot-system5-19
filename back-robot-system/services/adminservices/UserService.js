const UserModel = require('../../models/UserRouter');


const UserService = {
    login:async ({username, password}) => {
        return await UserModel.find({username, password});
    }
}
module.exports = UserService;