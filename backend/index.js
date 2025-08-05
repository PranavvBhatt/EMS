require('dotenv').config();

const express = require('express');
const app = express();
const cors = require('cors')
const  bodyParser = require('body-parser');   

const PORT = process.env.PORT || 3000;
require('./models/db')

app.use(bodyParser.json());

const EmployeeRouter = require('./routes/Employeeroutes');


app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));



app.use('/api/employees', EmployeeRouter);

app.use(express.json());


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
app.get('/', (req, res) => {
  res.send('EMPLOYEE MANAGEMENT SYSTEM');
});

