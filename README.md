
# Finance Data Processing Backend

## 📌 Description
This project is a backend system for managing financial records. It supports CRUD operations, dashboard analytics, role-based access control, and validation. The system is designed to serve data for a finance dashboard.

---

## 🚀 Features
- Create and fetch financial records
- Dashboard summary API (total income, total expense, balance)
- Role-based access control (admin, user)
- Input validation (reject empty data)
- MongoDB Atlas integration
- REST API using Express.js

---

## 🛠️ Tech Stack
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose

---

## 📡 API Endpoints

### Base Route
GET /
→ API Running

---

### Records
GET /api/records  
→ Fetch all records  

POST /api/records  
→ Create record (admin only)  

---

### Dashboard
GET /api/records/summary  
→ Get total income, expense, balance (admin only)  

---

## 🔐 Role-Based Access
Pass role in request headers:

admin → full access  
user → read-only access  

Example:
role: admin  

---

## ⚠️ Validation
- Amount and type are required fields  
- Empty data will be rejected  

---

## ▶️ Run Locally
npm install  
node src/app.js  

---

## 🔑 Environment Variable
 
MONGO_URI=mongodb+srv://testuser:Test1234@cluster0.c3nqzrq.mongodb.net/financeDB?appName=Cluster0

---

## 🌐 Live API
https://finance-backend-hlmp.onrender.com

---

## 💻 GitHub Repository
https://github.com/lalitakumarik300-arch/finance-backend.git 

---

## 📊 Example Response (Summary API)
{
  "totalIncome": 5000,
  "totalExpense": 2000,
  "balance": 3000
}
