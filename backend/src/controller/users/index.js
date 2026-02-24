const {UserModel} = require("../../models");
const { ResponseHandler } = require("../../utils");
const bcrypt = require('bcryptjs');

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
    async createUser(req, res, next){
        try {
            const body = req.bodyMode;
            const cekhash = body.password;

            const isBcryptHash = /^\$2[ayb]\$.{56}$/.test(cekhash);
            let passwordFix = cekhash;
            if(!isBcryptHash){
                const salt = await bcrypt.genSalt(15);
                passwordFix = await bcrypt.hash(cekhash, salt);
            }

            const inputParams = {
                id : body.id,
                name : body.name,
                password : passwordFix,
                is_active : body.is_active
            }

            await User.createUser(inputParams);

            return ResponseHandler.success(res,'User save successfully','',200);
        } catch (error) {
            return ResponseHandler.error(res, 'Internal Server Error', error);
        }
    }
    async deleteUser(req, res, next){
        try {
            const body = req.bodyMode;
            const inputParams = {
                id : body.id,
            }
            await User.deleteUser(inputParams);

            return ResponseHandler.success(res, 'Delete successfully','',200);
        } catch (error) {
            return ResponseHandler.error(res, 'Internal Server Error', error);
        }
    }
}
module.exports = { UserController: new UserController() };
