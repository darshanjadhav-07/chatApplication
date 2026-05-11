import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const connectMongo = async()=>{
    try{
       const conn =  await mongoose.connect(process.env.MONGODB_URL);
        console.log("Successfully connected mongodb"+conn.connection.host);
    }catch(error){
        console.log("Error in mongodb connection");
    }
}