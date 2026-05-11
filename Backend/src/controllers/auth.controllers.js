import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import getToken from "../lib/utils.js";
import cloudinary from "../lib/coludinary.js";

export const signup = async (req, res) => {
    const { email, fname, password } = req.body;
    try {
        if (!email || !fname || !password) {
            return res.status(500).json("All feilds are required");
        }

        //check weather the user is already register or not
        const user = await User.findOne({ email: email });

        if (user) {
            return res.status(500).json("Please login or use another account");
        }

        //check weather the password length is greater than 6
        if (password.length < 6) {
            return res.status(500).json("password must be atleast 6 characters");
        }

        //hashing the password
        const salt = await bcrypt.genSalt(9);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            email,
            fname,
            password: hashedPassword
        })


        if (newUser) {
            getToken(newUser._id, res);
            await newUser.save();
            const sendData = {
                "fname": newUser.fname,
                "userFrom": newUser.createdAt,
                "email": newUser.email
            }
            return res.status(200).json({ "message": "Successfully Signed Up", user: sendData });
        }

    } catch (error) {
        return res.status(500).json("Some error occured");
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    console.log(email)
    try {
        if (!email || !password) {
            return res.status(400).json({ "message": "Please enter the fild" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ "message": "Invalid credentials" });
        }

        const checkPassword = await bcrypt.compare(password, user.password);
        console.log(checkPassword)
        if (checkPassword) {
            getToken(user._id, res);
            return res.status(200).json({
                _id: user._id,
                fname: user.fname,
                email: user.email,
                profilePic: user.profilePic,
                createdAt: user.createdAt
            })
        }
        else {
            return res.status(500).json({ "message": "Invalid credentials" });
        }

    } catch (error) {
        return res.status(500).json({ "message": "some error occured" });
    }
}

export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 });
        return res.status(200).json({ "message": "successfully logged out" });
    } catch (error) {
        return res.status(500).json({ "message": "some error occured" });
    }
}

export const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    const userId = req.user._id;

    if (!profilePic) {
      return res.status(400).json({ message: "Profile pic is required" });
    }

    const uploadResponse = await cloudinary.uploader.upload(profilePic);
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: uploadResponse.secure_url },
      { new: true }
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log("error in update profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const checkAuth = (req, res) => {
    try {
        res.status(200).json(req.user);
    } catch (error) {
        console.log("Error in checkAuth controller", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};