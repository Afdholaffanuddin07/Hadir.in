const {UserModel} = require("../../models");
const { ResponseHandler } = require("../../utils");

const User = new UserModel();

class UserController {
    async getUsers(req, res, next){
        try{
            const dataUser = await User.getAllUser();
            console.log('data all user', dataUser);

            return ResponseHandler.success(res, 'Success get data user', dataUser);
        } catch (error) {
            console.error('Error fetching data: ', error);
            return error;
        }
    }
}
module.exports = { UserController: new UserController() };
