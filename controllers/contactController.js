const mongodb = require('../models/data/db');


// import { ObjectId } from 'mongodb';
const ObjectId = require('mongodb').ObjectId;

const getAllContact = async (req, res) => {
  try {
// 1. Get the database instance
    const db = mongodb.getDb().db('project1'); 
    
    // 2. Await the data directly (No .then() needed)
    const users = await db.collection('users').find().toArray();

    // 3. Send the response
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(users);
  } catch (err) {
    console.error(err); // Good for debugging
    res.status(500).json({ message: 'Failed to retrieve contacts', error: err.message });
  }
 
}


const getOneContact = async (req, res) => {
  try {
    const userId = new ObjectId(req.params.id);

// 1. Get the database instance
    const db = mongodb.getDb().db('project1'); 
    
    // 2. Await the data directly (No .then() needed)
    const users = await db.collection('users').find({_id:userId}).toArray();

    // 3. Send the response
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(users);
  } catch (err) {
    console.error(err); // Good for debugging
    res.status(500).json({ message: 'Failed to retrieve contacts', error: err.message });
  }
 
}


module.exports = {getAllContact, getOneContact};