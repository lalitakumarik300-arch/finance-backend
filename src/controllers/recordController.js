const path = require('path');
const Record = require(path.join(__dirname, '../models/Record.js'));

// CREATE with validation
exports.create = async (req,res)=>{
  const { amount, type, category } = req.body;

  if(!amount || !type){
    return res.status(400).json({ message: "Amount and type required" });
  }

  const data = await Record.create(req.body);
  res.json(data);
};

// GET ALL
exports.getAll = async (req,res)=>{
  const data = await Record.find();
  res.json(data);
};

// DASHBOARD SUMMAR
exports.getSummary = async (req, res) => {
  const records = await Record.find();

  let income = 0;
  let expense = 0;

  records.forEach(r => {
    if (r.type === "income") income += r.amount;
    else expense += r.amount;
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    balance: income - expense
  });
};