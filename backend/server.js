
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

/**
 * NOTE: This is a basic scaffold. For full functionality:
 * 1) Install dependencies (npm install)
 * 2) Start MongoDB and configure mongoose.connect below
 * 3) Implement auth if needed
 */

// sample routes
app.post('/api/createAccount', (req,res)=>{
  // save to DB in real app
  console.log('create account', req.body);
  res.json({ok:true, msg:'Account created', account:req.body});
});

app.get('/api/search', (req,res)=>{
  const q = req.query.q || 'plastic';
  res.json({term:q, rates:[{weightKg:1, price:20}]});
});

app.listen(4000, ()=> console.log('Server running on port 4000'));
