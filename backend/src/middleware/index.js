const { auth : authMiddleware  } = require("./authentication");
const { authorization : otorisasiMiddleware  } = require("./authorization");
const { mode : modeMiddleware } = require("./mode");
const { decryption : decrypMiddleware } = require("./decryption");


module.exports = {
    authMiddleware,
    otorisasiMiddleware,
    modeMiddleware,
    decrypMiddleware,
}