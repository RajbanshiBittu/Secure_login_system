import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../Model/user.model.js';
import dotenv from 'dotenv';


dotenv.config();
const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).send(`Welcome to our homepage`);
});

router.post("/signup",  async (req, res) => {
    try{
        const { username, email, password} = req.body;
        if(!username || !email || !password){
            return res.status(400).json({message: `All fields are required.`})
        }

        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(409).json({message: `User already exists.`});

        //hash the passwrod
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({username, email, password: hashedPassword});
        await newUser.save();

        return res.status(201).json({message: "User registered succesfully."})
    }
    catch(error){
        console.error(`Signup error`, error);
        res.status(500).json({message: "Internal server error", error: error})
    }
})

router.post("/login", async (req, res) => {
    try{
         const {email, password} = req.body;
         if(!email || !password){
            return res.status(400).json({message: `Email & password are required.`})
        }

        const existingUser = await User.findOne({email}).select('+password');
        if(!existingUser){
            return res.status(401).json({message: 'User not found.'});
        }

        const isValid = await bcrypt.compare(password, existingUser.password);
        if(!isValid){
            return res.status(401).json({message: "Invalid email or password."});
        }

        const token = jwt.sign(
            {
                userId: existingUser._id,
                userName: existingUser.username,
                email: existingUser.email,
            },
            process.env.JWT_SECRET || 'defaultSecret',
            {expiresIn: "2d"}

        );

        return res.status(200).json({
            // token,
            // user: {
            //     userId: existingUser._id,
            //     username: existingUser.username,
            //     email: existingUser.email,
            // },
            message: `User login successful.`
        });
    }
    catch(error) {
        console.error(`Login error`, error);
        res.status(500).json({message: "Internal server error", error: error.message});
    }
})

router.post("/logout", async (req, res) => {
    try{
        return res.status(200).json({message: `Logout successful.`})
    }
    catch(error){
        console.error(`Logout error`, error);
        return res.status(500).json({message: `Internal server error`});
    }
})

export {router as userRoutes};
