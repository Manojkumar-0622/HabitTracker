import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import Routes from "./routes/Routes.js"
import connectDB from "./config/dbConnection.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors())
app.use(express.json())
app.use('/api/',Routes);

app.get('/',(req,res)=>{
    res.send("Nodemon Working  fine")
});

app.listen(PORT,()=>{
    console.log(`note server is running on port number ${PORT}`)
})