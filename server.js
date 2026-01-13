// const express = require('express');
import express from 'express'
// const { default: routes } = require('./routes/contact')
const app = express();
// const contactRoutes = require('./routes/contact');
import routes from './routes/contact.js';
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/contact', routes );

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
