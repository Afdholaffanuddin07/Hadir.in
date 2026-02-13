const { ResponseHandler } = require("../../utils");
const { MODE } = require("../../config/env");

exports.mode = async (req, res, next) => {
    try {
        // if (!body) {
        //     console.log("Body tidak terdeteksi!");
        // }
        req.bodyMode = MODE === "development" ? req.body : req.decrypt;
        console.log("Ini body : ", req.body);
        console.log("Ini decrypt : ", req.decrypt);
        console.log("This is Mode : ", MODE);
        next();
    } catch (error) {
        console.log("MODE prosseing error", error.message);
        return ResponseHandler.error(res, "Internal Server Error");
    }
}
