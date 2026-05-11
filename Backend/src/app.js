import express from "express";
import dotenv from "dotenv";
import authRoute from "./routes/auth.route.js";
import {connectMongo} from "./lib/db.js";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import messageRoute from "./routes/message.route.js";
import cors from "cors";

// init dotenv
dotenv.config();

//init express
const app = express();

//init middlewares
app.use(bodyParser.urlencoded({extended:true}));
app.use(cookieParser());
app.use(express.json({ limit: "10mb" })); 
app.use(express.urlencoded({ limit: "10mb", extended: true })); 
app.use(cors({
    origin:"http://localhost:5173",
    methods: "GET,POST,PUT,DELETE",
    credentials:true
}))

//get port from env
const PORT = process.env.PORT;

//auth routes
app.use("/api/auth",authRoute);

//message routes
app.use("/api/messages",messageRoute);

//listen the app 
app.listen(PORT,()=>{
    console.log(`Server LIve on localhost:${PORT}`);
    connectMongo();
})
