const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("DB Connected");

    mongoose.connection.on('connected', () => {
      console.log('Mongoose connected');
    });

    app.use('/api/records', require('./routes/recordRoutes'));

    app.get('/', (req,res)=>{
      res.send("API Running");
    });

    app.listen(3000, () => {
      console.log("Server running");
    });

  } catch (error) {
    console.log("DB Error:", error);
  }
}

startServer();


