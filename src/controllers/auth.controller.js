import User from "../model/user.model.js";
import bcrypt from 'bcryptjs';
import jwt, { decode } from 'jsonwebtoken';
import {generateAccessToken,generateRefreshToken} from "../utill/jwt.js";



export const register = async( req, res) => {

    try{
        const{name,email, password}=  req.body;

        const userExists = await User.findOne({email});

        if(userExists){
            return res.status(400).json({
                massage:"user already exists",
            });
        }

        const hashedPassword= await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            success: true,
            message:"User registered successfully",
            user,
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
};




export const login = async( req, res)=>{
     
    try{
        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
            message:"User not found",
        });
       }

       const isMatch = await bcrypt.compare(
        password,
        user.password
       );

       if(!isMatch){
        return res.status(400).json({
            massage:"invalid credentials",
        });
       }
        
                
       const accessToken =  generateAccessToken(userId);
       const refreshToken =     generateRefreshToken(userId);

       await user.save();

       res.status(200).json({
        success:true,
        accessToken,
        refreshToken,
       });



}
     catch (error){
       res.status(500).json ({
        message: error.massage,
       });
     }

};




export const refreshToken = async(req,res)=>{
    try {
        const {refreshToken}= req.body;

        if(!refreshToken){
            return res.status(401).json({
                massage:"Refresh token required",
            });
        }

        const user = await User.findOne({
            refreshToken,
        });

        if(!user){
            return res.status(403).json({
                message:"Invalid refresh token",
            });
        }

        jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET,
            (err, decode)=>{
                if(err){
                    return res.status(403).json({
                        massage: "Refresh token expired",
                    });
                }

                const newAccessToken = generateAccessToken(decode.userId);

                res.status(200).json({
                    accessToken:newAccessToken,
                });
            }
 

        );

    } catch (error){
         res.status(500).json ({
        message: error.massage,
       });
     }
};

