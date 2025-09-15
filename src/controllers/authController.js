import User from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    try{
        const {username, email, password} = req.body;
        const user = await User.findOne({email});
        if(user) {
            console.log(user);
            return res.status(400).json({
                status: "error",
                message: "User already exist with this email",
                data: {
                    username: user.username,
                    email:user.email,
                }
            });

        }

        const salt = await bcrypt.genSalt(Number(process.env.ENCRYPT_SALT_ROUNDS));
        const hashedPassword = await bcrypt.hash(password,salt);
        const newUser = new User({
            username,
            email,
            password : hashedPassword,
        });
        await newUser.save();
        res.status(201).json({
            status: "success",
            message: "User registeration successfull",
            data: newUser
        })
    } catch(error){
        console.log(error);


    }


}

export const loginUser = async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                status: "error",
                message: "User doesnot exist with this email",
                data:{
                    email,
                }
            })
        }
        
        const ispasswordvalid = await bcrypt.compare(password, user.password)
        if(!ispasswordvalid){
            return res.status(400).json({
                status: "error",
                message: "Invalid password",
                data: {
                    email,
                    password,
                },
            });
        }

        const token = jwt.sign({
            id: user._id,
            role: user.role,

        }, process.env.JWT_AUTH_SECRET_KEY)
        res.status(200).json({
            status: "success",
            message: "User logged in successfully",
            data: {
                username: user.username,
                email: user.email,
                role: user.role,
                token,

            },
        });



    }catch(error){
        console.log(error);

    }


}