// const express = require('express');
const express = require('express');
// const {intiDb} = 'express'
const { intiDb, getDb } = require('./models/data/db');

const app = express();
// const contactRoutes = require('./routes/contact');
const routes = require('./routes/contact')
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', routes );
app.use('/users', routes );
app.use('/:id', routes );

intiDb(

    (err)=>{
        if(err){
            console.log('Unable to connect to database');
            
        }
        else{
            console.log('Connected to database');
            app.listen(port, () => {
  console.log(`DbServer is connected and the server is  running on http://localhost:${port}`);
});
        }
    }
)


