const { CryptoService } = require("../crypting");
const { MODE } = require("../../config/env");

class ResponseHandler {
    static success(res, message, data, statusCode = 200){
        console.log("[INFO]: server run in mode ");

        const bodyResponse = {
            status: "success",
            message,
            data,
        };

        console.log(`[INFO]: endpoint hitted | message: ${message} | data:${data}`);
        
        if(MODE === "development"){
             return res.status(statusCode).json(bodyResponse);
        }else{
            const parsBody = JSON.stringify(bodyResponse);
            const encryptBody = CryptoService.encrypt(parsBody);
            console.log("ini isi body",encryptBody);
            return res.status(statusCode).json({
                msg: encryptBody
            });
        }
    }

    static error(res, message, error, statusCode = 500){
        console.log("[INFO]: server run in mode");

        const bodyResponse = {
            status: "error",
            message,
            error,
        };

        console.log(
        `[INFO]: endpoint hitted | message: ${message} | error:${error}`
        );

         if(MODE === "development"){
             return res.status(statusCode).json(bodyResponse);
        }else{
            const parsBody = JSON.stringify(bodyResponse);
            const encryptBody = CryptoService.encrypt(parsBody);
            return res.status(statusCode).json({
                msg: encryptBody
            });
        }
    }
}

module.exports = ResponseHandler;