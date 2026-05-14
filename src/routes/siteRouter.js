
const express = require('express');
const siteRouter = express.Router();
const siteController = require('../controllers/siteController');

siteRouter.get('/', siteController.home);
siteRouter.get('/about', siteController.about);
siteRouter.get('/contact', siteController.contact);

module.exports = siteRouter;