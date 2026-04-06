

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("DB Connected"))
.catch(err=> console.log(err));

app.use('/api/records', require('./routes/recordRoutes'));

app.get('/', (req,res)=>{
  res.send("API Running");
});

app.listen(3000, ()=> console.log("Server running"));