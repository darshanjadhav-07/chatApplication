import express, { Router } from "express";
import { login, logout, signup, updateProfile, checkAuth} from "../controllers/auth.controllers.js";
import {protectRoute} from "../middlewares/auth.middleware.js"

const router = express.Router();

// signUp route
router.post("/signup",signup);

// login route
router.post("/login",login);

// logout route
router.get("/logout",logout);

//update the profile
router.put("/update",protectRoute,updateProfile);

//check auth
router.get("/check",protectRoute,checkAuth);

export default router;