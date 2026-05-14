const Idea = require("../models/idea.model");

class IdeaService {
  async createIdea(data, userId) {
    
    let feasibility = "Low";
    if (data.description.length > 100) feasibility = "High";
    else if (data.description.length > 50) feasibility = "Medium";

    const newIdea = new Idea({
      title: data.title,
      description: data.description,
      category: data.category || "Tech",
      feasibility: data.feasibility || feasibility,
      author: userId
    });

    return await newIdea.save();
  }

  async getAllIdeas() {
    
    return await Idea.find().populate("author", "username").sort({ createdAt: -1 });
  }


  async getIdeaById(id) {
    return await Idea.findById(id).populate("author", "username");
  }
}

module.exports = new IdeaService();