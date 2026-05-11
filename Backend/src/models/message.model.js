import { timeStamp } from "console";
import mongoose from "mongoose";

const messageSchema = mongoose.Schema(
    {
        senderId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        recerverId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        text:{
            type:String
        },
        image:{
            type:String
        }
    },
    {timeStamp:true}
)

const Message = mongoose.model("Message",messageSchema);

export default Message;