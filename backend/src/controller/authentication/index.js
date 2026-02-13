const {AuthModel} = require("../../models");
const {ResponseHandler,validateRequiredFields,CryptoService,JwtService} = require('../../utils');


const Auth = new AuthModel();

class AuthController {
    async Login(req, res, next){
       try {
        console.log("ini suksess");
        const body = req.bodyMode;
        const { name, password } = body;
        console.log(body);
        
        const userExits = await Auth.findUserLogin(name,password);
        console.log(userExits);
        if(!userExits){
            return ResponseHandler.error(res,'Invalid user and password', null, 404);
        }
        const user = userExits;
        console.log("ini suksess");
        const payload = { id: user.id, name: user.name}
        console.log("ini suksess");
        // const encryptedPayload = CryptoService.encrypt(JSON.stringify(payload));
        const newToken = JwtService.generateToken(payload);
        
        const responseLogin = {
            token : newToken,
            user_id: user.id,
            name: user.name
        };

        return ResponseHandler.success(res, 'Login Successfull', responseLogin, 200);

       } catch (error) {
        return ResponseHandler.error(res, 'Internal Server Error', error, 500);
       }
    }
}
module.exports = { AuthController: new AuthController() };