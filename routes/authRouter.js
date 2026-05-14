const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authRouter = require('./routes/authRouter');
app.use('/auth', authRouter);

router.get("/login", authController.showLogin);
router.post("/login", authController.login);
router.post("/register", authController.register); 

module.exports = router;