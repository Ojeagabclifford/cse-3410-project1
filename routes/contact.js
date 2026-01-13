
import {getContact , postContact} from '../controllers/contactController.js' 
import express from 'express';
const routes = express.Router();


routes.get('/',getContact
);

routes.post('/new',postContact
);

export default routes;
 