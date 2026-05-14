const express = require('express');
const userRouter = express.Router();
const authController = require("../controllers/authController"); 

userRouter.get("/login", authController.showLogin);
userRouter.post("/login", authController.login);
userRouter.get("/register", authController.showRegister); 
userRouter.post("/register", authController.register);

userRouter.get('/logout', authController.logout);
userRouter.get('/profile', authController.profile);

module.exports = userRouter;