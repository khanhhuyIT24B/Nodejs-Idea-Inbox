const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

router.get("/", (req, res) => {
    try {
        // lấy token từ cookie
        const token = req.cookies.token;

        // chưa đăng nhập
        if (!token) {
            return res.redirect("/user/login");
        }

        // kiểm tra token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // lưu user nếu cần
        req.user = decoded;

        // đăng nhập rồi → trang chủ
        return res.render("home", {
            title: "Trang chủ - Idea Inbox",
            user: decoded
        });

    } catch (error) {
        // token lỗi/hết hạn
        return res.redirect("/user/login");
    }
});

module.exports = router;