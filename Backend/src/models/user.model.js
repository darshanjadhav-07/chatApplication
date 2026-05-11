import { timeStamp } from "console";
import mongoose from "mongoose";
import { type } from "os";

const userSchema  = mongoose.Schema(
    {
    email:{
        type:String,
        require:true,
        unique:true
    },
    fname:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true,
        minlenght:6
    },
    profilePic:{
        type:String,
        default:""
    }
},
{ timestamps: true }
)

const User = mongoose.model("User",userSchema);

export default User;