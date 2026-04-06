const path = require('path');
const Record = require(path.join(__dirname, '../models/Record.js'));




exports.create = async (req,res)=>{
  const data = await Record.create(req.body);
  res.json(data);
};

exports.getAll = async (req,res)=>{
  const data = await Record.find();
  res.json(data);
};