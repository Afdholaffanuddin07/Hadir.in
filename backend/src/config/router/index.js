const express = require('express');
const { UserController,AuthController } = require("../../controller");
const { MODE } = require("../env");
const { authMiddleware, otorisasiMiddleware, decrypMiddleware, modeMiddleware } = require("../../middleware");

module.exports = (app) => {
    // app.get('/agung', (req, res) => {
    //     res.send('Hello Kontol');
    // });
    const typeMiddleware = MODE === "development" ? [] : [decrypMiddleware];

    //auth
    app.post('/login', [...typeMiddleware], modeMiddleware, AuthController.Login);
    //app.put('/changePassword', [...typeMiddleware], modeMiddleware, AuthController.changePassword);
    app.put('/logout', authMiddleware, AuthController.Logout);

    //users
    app.get('/users',authMiddleware, UserController.getUsers);
    app.post('/createUsers', authMiddleware, [...typeMiddleware], modeMiddleware, UserController.createUser);
    app.delete('/deleteUser', authMiddleware, [...typeMiddleware], modeMiddleware, UserController.deleteUser);

    //
    
    
};