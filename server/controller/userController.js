import bcrypt  from 'bcryptjs'
import User from "../models/user.js";
import { generateUserToken } from '../lib/utils.js';
import cloudinary from '../lib/cloudinary.js'


 export const signUp = async (req,res)=>{
    
    try{
        const {fullName,email, password, bio} = req.body
        console.log({fullName,email, password, bio})
        console.log(!fullName && !email && !password && !bio)
        if(!fullName && !email && !password && !bio)
        {
            return res.json({
                success:false,
                message:'Missing Details !'
            })
        }
        const user = await User.findOne({email:email})
        if(user)
        {
            return res.json({
                success:false,
                message: 'user already exist !'
            })
        }
        
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password,salt)
        const newUser = await User.create({
            fullName: fullName,
            email: email,
            password: hashPassword,
            bio:bio
        })

        const token  = generateUserToken(newUser._id)

        return res.json({
            success:true,
            userData:newUser,
            token:token,
            message:"User created successfully !"
        })
    }
    catch(error)
    {
        console.log(error.message)
        return res.json({
            success:true,
            message:error.message
        })
    }
}

export const login = async (req,res)=>{

    try{
        const {email,password} = req.body
        
        if(!email || !password) return res.json({
            success:false,
            message:"credentials empty !"
        })
        
        let savedUser = await User.findOne({email:email})
        if (!savedUser) return res.json({success:false,message:'incorrect email or password !'})
        
        let isSamePassword = await bcrypt.compare(password,savedUser.password)
        if(!isSamePassword) return res.json({success:false,message:'incorrect email or password !'})
        
        let token = generateUserToken(savedUser._id)
        
        return res.json({
            success:true,
            token:token,
            message:"user login successful !"
        })
    }
    catch(error)
    {   
        console.log(error.message)
        return res.json({success:false,message:error.message})
    }
}

export const updateUserProfile = async (req,res)=>{
 
    try {
        const {profilePic,bio,fullName} = req.body
        const userId = req.user._id
        let updatedUser
        if(!profilePic)
        {
            updatedUser = await User.findByIdAndUpdate(userId,{bio,fullName},{new:true})
        }
        else{
           const upload = await cloudinary.uploader.upload(profilePic)
           updatedUser = await User.findByIdAndUpdate(userId,{profilePic:upload.secure_url,bio,fullName},{new:true})
        }

        return res.status(202).json({
            success:true,
            userData:updatedUser
        })

    } catch (error) {
        
        console.log(error.message)
        
    }
}