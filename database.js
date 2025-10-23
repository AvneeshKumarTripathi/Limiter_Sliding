import express from "express";
import mongoose from "mongoose";
import { Schema } from "mongoose"; 

async function main() {
    try {
        await mongoose.connect(process.env.DB_URL); 
        console.log("✅ MongoDB connected successfully");      
    }
    catch(err){
        console.error("❌ MongoDB connection error:", err);
    }
}
export default main;