const { CryptoService, validateRequiredFields, ResponseHandler} = require("../../utils");

exports.decryption = async (req, res, next) => {
    try {
        const {body} = req;
        const {msg} = body;
        const validateKey = ["msg"];
        const resultValidate = validateRequiredFields(body, validateKey, res);

        if(!resultValidate.success) return;

        const encryptedData = CryptoService.decryption(msg);
        const parseData = JSON.parse(encryptedData);

        req.decrypt = parseData;

        next();
    } catch (error) {
        return ResponseHandler.error(res, 'Internal Server Error');
    }
}