import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRouter from './routes/auth.routes.js';
import errorHandler from './middleware/error.js';

const PORT = process.env.PORT || 5000;

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

connectDB();


app.use("api/auth", authRouter);

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.listen(PORT, ()=>{
    console.log(`server running on port ${PORT}`);
});

app.use(errorHandler);


