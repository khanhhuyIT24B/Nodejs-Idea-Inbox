const Joi = require('joi');

const ideaValidate = (data) => {
  const schema = Joi.object({
    title: Joi.string().min(5).max(100).required(),
    description: Joi.string().min(10).required(),
    category: Joi.string().valid('Tech', 'Business', 'Life'),
    feasibility: Joi.string().valid('Low', 'Medium', 'High')
  });
  return schema.validate(data);
};

module.exports = { ideaValidate };