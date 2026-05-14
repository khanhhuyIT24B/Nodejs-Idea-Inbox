const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// Hiển thị trang đăng nhập
const showLogin = (req, res) => {
    res.render("auth/login", {
        title: "Đăng nhập",
        error: null,
        hideHeader: true
    });
};


// Hiển thị trang đăng ký
const showRegister = (req, res) => {
    res.render("auth/register", {
        title: "Đăng ký",
        error: null,
        hideHeader: true
    });
};


// Đăng nhập
const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({
            username
        });

        // kiểm tra tài khoản
        if (
            !user ||
            !(await bcrypt.compare(
                password,
                user.password
            ))
        ) {
            return res.render(
                "auth/login",
                {
                    title: "Đăng nhập",
                    error:
                        "Sai tài khoản hoặc mật khẩu!",
                    hideHeader: true
                }
            );
        }

        // tạo token
        const token = jwt.sign(
            {
                id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // lưu cookie
        res.cookie("token", token, {
            httpOnly: true
        });

        // login thành công
        res.redirect("/");

    } catch (error) {
        console.error(error);

        res.status(500).send(
            "Lỗi server khi đăng nhập"
        );
    }
};


// Đăng ký
const register = async (req, res) => {
    try {
        const {
            username,
            password
        } = req.body;

        // kiểm tra username tồn tại
        const existingUser =
            await User.findOne({
                username
            });

        if (existingUser) {
            return res.render(
                "auth/register",
                {
                    title: "Đăng ký",
                    error:
                        "Tên đăng nhập đã tồn tại!",
                    hideHeader: true
                }
            );
        }

        // hash password
        const salt =
            await bcrypt.genSalt(10);

        const hashedPassword =
            await bcrypt.hash(
                password,
                salt
            );

        // tạo user
        await User.create({
            username,
            password:
                hashedPassword
        });

        // quay lại login
        res.redirect(
            "/user/login"
        );

    } catch (error) {
        console.error(error);

        res.render(
            "auth/register",
            {
                title: "Đăng ký",
                error:
                    "Có lỗi xảy ra khi đăng ký!",
                hideHeader: true
            }
        );
    }
};


// Logout
const logout = (
    req,
    res
) => {
    res.clearCookie(
        "token"
    );

    res.redirect(
        "/user/login"
    );
};


// Profile
const profile = (
    req,
    res
) => {
    res.render(
        "auth/profile",
        {
            user:
                req.user ||
                null
        }
    );
};


module.exports = {
    showLogin,
    showRegister,
    login,
    register,
    logout,
    profile
};