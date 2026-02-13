const CryptoJS = require("crypto-js");
const { SECRET_CRYPTO } = require("../../config/env");

class CryptoService{
    static encrypt(text){
        try {
            const iv = CryptoJS.lib.WordArray.random(16);
            const encrypted = CryptoJS.AES.encrypt(text,CryptoJS.enc.Hex.parse(SECRET_CRYPTO),{iv:iv});
            const encryptedString = iv.toString(CryptoJS.enc.Hex) + ":" + encrypted.toString();
            return encryptedString;
        } catch (error) {
            console.log("Error Processing Encryption", error);
            throw error
        }
    }

    static decrypt(encryptedBody){
        try {
            const [ivHex,encryptedData] = encryptedBody.split(":");
            const iv = CryptoJS.enc.Hex.parse(ivHex);
            const decrypted = CryptoJS.AES.decrypt(encryptedData, CryptoJS.enc.Hex.parse(SECRET_CRYPTO),{iv:iv});
            const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);
            return decryptedString;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }
}

module.exports = { CryptoService };