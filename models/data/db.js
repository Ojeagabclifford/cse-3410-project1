const dotenv = require('dotenv');
dotenv.config();


const mongobd = require('mongodb');
const MongoClient = mongobd.MongoClient;

let _db = null;


const  intiDb =  async (callback) => {
  try {
    const client = await MongoClient.connect(process.env.MONGODB_URI);
    _db = client;
    console.log('Database connection established');
    return callback(null,_db);
  } catch (err) {
    console.error('Database connection failed', err);
    return callback(err);
  }}


const getDb =  () =>
{
    if(!_db){
        throw new Error('Database not initialized');    
    }
    else{
        return _db;
    }

}
    


module.exports = { intiDb, getDb };

