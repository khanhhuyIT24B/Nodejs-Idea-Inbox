const express = require("express");
const router = express.Router();


const bookRouter = require("./bookRouter");


router.use("/books", bookRouter);

router.get("/", (req, res) => {
    res.send("Home page");
});

module.exports = router;