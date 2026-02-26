const express=require('express');
const app=express();
const mongoose=require('mongoose');
const connectDb=require('./db/db');
const taskRoutes=require('./routes/task.routes');
require('dotenv').config();
const cors = require("cors");
app.use(cors());



app.use(express.json());
connectDb();



app.use('/api/task',taskRoutes);




app.listen(5000,()=>{
    console.log('Server is running on port 5000');
});