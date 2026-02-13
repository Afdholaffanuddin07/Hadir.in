const express = require('express');
const { UserController,AuthController } = require("../../controller");
const { MODE } = require("../env");
const { authMiddleware, otorisasiMiddleware, decrypMiddleware, modeMiddleware } = require("../../middleware");

module.exports = (app) => {
    // app.get('/agung', (req, res) => {
    //     res.send('Hello Kontol');
    // });
    const typeMiddleware = MODE === "development" ? [] : [decrypMiddleware];

    app.post('/login', [...typeMiddleware], modeMiddleware, AuthController.Login);
    app.get('/users',authMiddleware, UserController.getUsers);
    


    //app.post('/addUser', );
};