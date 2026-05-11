import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import { getMessages, getUsersForSideBar, sendMessage } from "../controllers/message.controller.js";

const router = express.Router();

// get users for side bar
router.get("/users",protectRoute,getUsersForSideBar);

//get messages of the sender and recever
router.get("/:id",protectRoute,getMessages);

//send message 
router.post("/send/:id",protectRoute,sendMessage);

export default router;