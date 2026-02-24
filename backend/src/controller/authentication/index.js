const {AuthModel} = require("../../models");
const {ResponseHandler,validateRequiredFields,CryptoService,JwtService} = require('../../utils');
const bcrypt = require('bcryptjs');

const Auth = new AuthModel();

class AuthController {
    async Login(req, res, next){
       try {
        const body = req.bodyMode;
        const { name, password } = body;
        
        const userExits = await Auth.findUserLogin(name);
        if(!userExits){
            return ResponseHandler.error(res,'Invalid user', null, 404);
        }

        const [user] = userExits;

        if(user.ldap_login === '1'){
            console.log("login menggunakan ldap");
            
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            const failedAttempt = user.failed_attempt + 1;
            await Auth.updateFailedPass(name,failedAttempt);
            const MAX_FAILED_PASS = 3 ; 
            if(failedAttempt >= MAX_FAILED_PASS){
                await Auth.updateBlockedUser(name);
                return ResponseHandler.error(res,'Account Blocked because max failed', null, 404);
            }
            return ResponseHandler.error(res,'Invalid password', null, 404);
        }

        if(user.login_status === '1'){
           return ResponseHandler.error(res,'User already logged in', null, 404);
        }

        if(user.is_active === '0'){
            return ResponseHandler.error(res,'Account Blocked', null, 404);
        }

        const listMenu = await Auth.getListMenu(name);

        const payload = { id: user.id, name: user.name}
        const encryptedPayload = CryptoService.encrypt(JSON.stringify(payload));
        const newToken = JwtService.generateToken({ data: encryptedPayload });
        
        const responseLogin = {
            token : newToken,
            user_id: user.id,
            name: user.name,
            listMenu: listMenu
        };

        await Auth.updateLogginUser(name);
        if(user.failed_attempt >= 0){
            await Auth.updateSuccessPass(name);
        }

        return ResponseHandler.success(res, 'Login Successfull', responseLogin, 200);

       } catch (error) {
        return ResponseHandler.error(res, 'Internal Server Error', error, 500);
       }
    }

    async Logout(req,res,next){
        try {
            const { id } = req.user;
            await Auth.updateLogout(id);
            return ResponseHandler.success(res, "Logout Success", {});
        } catch (error) {
            ResponseHandler.error(res, "Internal Server Error", error, 500);
        }
    }

    async resetPassword(req, res, next){
        try {
            const body = req.bodyMode;
            const { id, pass, newpass } = body;
            const validateKey = ['id','pass','newpass']
            const resultValidate = validateRequiredFields(body, validateKey, ress);

        } catch (error) {
            
        }
    }
}
module.exports = { AuthController: new AuthController() };