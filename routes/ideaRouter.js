const express = require("express");
const router = express.Router();
const ideaController = require("../controllers/ideaController");
const auth = require("../helpers/jwt.helper");

router.get("/", auth, ideaController.listIdeas);
router.get("/list", auth, ideaController.listIdeas);

router.get("/add", auth, ideaController.showAdd);
router.post("/add", auth, ideaController.createIdea);

router.get("/edit/:id", auth, ideaController.showEdit);
router.post("/edit/:id", auth, ideaController.updateIdea);

router.get("/delete/:id", auth, ideaController.deleteIdea);


router.get("/:id", auth, ideaController.getIdeaById);

module.exports = router;