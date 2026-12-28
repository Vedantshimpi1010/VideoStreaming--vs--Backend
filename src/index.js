import "dotenv/config";

import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
//import app from "./app.js";

import connectDB from "./db/db.js";

// Do not open the HTTP server until MongoDB connects successfully.
connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000 , () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    })
    app.on("error", (error) => {
        console.error("Error starting the server:", error);
    })
})
.catch((error) => {
  console.error("Error occuring to MongoDB:", error);
});







/*
import express from "express";
const app = express();

(async () => {
    try {
        await mongoose.connect('${process.env.MONGO_URI}/{DB_NAME}')
        app.on("error", (error) => {
            console.log("Error : ", error);
            throw error;
        })
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        })


    } catch (error) {
        console.log("Error : ", error);
        throw error;
    }
})()
    */