const Idea = require("../models/idea.model");

const listIdeas = async (req, res) => {
    try {
        const ideas = await Idea.find().sort({ createdAt: -1 }); 
        res.render("ideas/list", { ideas: ideas });
    } catch (error) {
        console.error("Lỗi lấy danh sách:", error);
        res.status(500).send("Không thể tải danh sách ý tưởng.");
    }
};

const showAdd = (req, res) => {
    res.render("ideas/add-idea");
};

const createIdea = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        await Idea.create({
            title,
            description,
            category, 
            author: req.user.id 
        });
        res.redirect("/ideas"); 
    } catch (err) {
        console.error(err);
        res.status(500).send("Không thể lưu ý tưởng. Hãy kiểm tra lại dữ liệu!");
    }
};

const showEdit = async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id); 
        if (!idea) return res.status(404).send("Không tìm thấy ý tưởng!");
        res.render("ideas/edit", { idea });
    } catch (error) {
        res.status(500).send("Lỗi tải trang sửa");
    }
};

const updateIdea = async (req, res) => {
    try {
        await Idea.findByIdAndUpdate(req.params.id, req.body); 
        res.redirect("/ideas");
    } catch (error) {
        res.status(500).send("Lỗi cập nhật!");
    }
};

const deleteIdea = async (req, res) => {
    try {
        await Idea.findByIdAndDelete(req.params.id); 
        res.redirect("/ideas");
    } catch (error) {
        res.status(500).send("Lỗi xóa ý tưởng!");
    }
};

const getIdeaById = async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id);
        if (!idea) return res.status(404).send("Không tìm thấy ý tưởng!");
        res.render("ideas/detail", { idea });
    } catch (error) {
        res.status(500).send("Lỗi hệ thống");
    }
};

module.exports = {
    listIdeas,
    showAdd,
    createIdea, 
    showEdit, 
    updateIdea, 
    deleteIdea, 
    getIdeaById
};