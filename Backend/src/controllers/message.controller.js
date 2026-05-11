import User from "../models/user.model.js";
import cloudinary from "../lib/coludinary.js";
import Message from "../models/message.model.js";
export const getUsersForSideBar = async(req,res)=>{
    const user = req.user;
    try{
        if(!user){
            return res.status(400).json({"message":"no user logged in"});
        }
        const allUsers = await User.find({"_id":{$ne:user._id}}).select("-password");

        if(!allUsers){
            return res.status(400).json({"message":"no users found"});
        }
        console.log(allUsers)
        return res.status(200).json(allUsers);

    }catch(error){
        return res.status(500).json({"message":"something went wrong"});
    }
}

export const getMessages = async(req,res)=>{
    const {id:userToSendId} = req.params;
    console.log(userToSendId);
    const myId = req.user._id;
    try{
        if(!userToSendId || !myId){
            res.status(400).json({"message":"no id found"});
        }
        const messages = await Message.find({
             $or:[
                {senderId:myId,recerverId:userToSendId},
                {senderId:userToSendId,recerverId:myId}
            ]
        });

        if(!messages){
            res.status(400).json({"message":"no messages found"});
        }

        res.status(200).json(messages);
        
    }catch(error){
        res.status(500).json({"message":"Something went wrong"});
    }
}

export const sendMessage = async(req,res)=>{
    const {text,image} = req.body;
    const senderId = req.user._id;
    const { id: recerverId } = req.params;
    console.log(recerverId);
    try{
        if(!text && !image){
            res.status(400).json({"message":"fields are required"});
        }
        let imageUrl;
        if(image){
            const uploadeImage = await cloudinary.uploader.upload(image);
            imageUrl = uploadeImage.secure_url;
        }

        const newMessage = new Message({
            senderId,
            recerverId,
            text:text,
            image:imageUrl
        });

        console.log(newMessage)

        await newMessage.save();

        res.status(201).json(newMessage);

    }catch(error){
        res.status(500).json({"message":"something went wrong"});
    }
}