import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";


const app = express();
dotenv.config();

app.use(cors({origin: process.env.CLIENT_URL, credentials: true}));
app.use(cookieParser());

