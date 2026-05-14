require("dotenv").config();
const express = require("express");
const path = require("path"); 
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");

const app = express();


mongoose.connect(process.env.MONGO_URI) 
  .then(() => console.log("MongoDB connected "))
  .catch(err => console.error("Lỗi kết nối DB :", err));

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public"))); 


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use("/", require("./routes/index"));
app.use("/ideas", require("./routes/ideaRouter")); 
app.use("/user", require("./routes/userRouter")); 

app.use((req, res) => {
    res.status(404).send("Trang bạn tìm không tồn tại!");
});

module.exports = app;