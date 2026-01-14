

const express = require('express');
const routes = express.Router();
const contactRoutes = require('../controllers/contactController');


routes.get('/',contactRoutes.getAllContact
);


routes.get('/:id',contactRoutes.getOneContact
);

module.exports = routes;
 