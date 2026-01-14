

const express = require('express');
const routes = express.Router();
const contactRoutes = require('../controllers/contactController');


routes.get('/',(req,res)=>{
    res.send('Welcome to the Contact API');
}
);


routes.get('/users',contactRoutes.getAllContact
);


routes.get('/:id',contactRoutes.getOneContact
);

module.exports = routes;
 