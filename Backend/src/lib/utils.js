import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const getToken = (userId,res)=>{
    console.log(process.env.JWT_SEC)
    const token = jwt.sign({userId},process.env.JWT_SEC,{
        expiresIn:"7d"
    })

    res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.NODE_ENV !== "development"
    })
}

export default getToken;