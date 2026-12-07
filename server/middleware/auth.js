import jwt from 'jsonwebtoken'
import User from '../models/user.js'

export const protectUserRoute = async(req,res,next)=>{

    try {
        const token = req.headers.token
        const decodedToken = await jwt.verify(token,process.env.JWT_SECRET)
        const user = await User.findById(decodedToken.userId).select("-password")
        if(!user)
        {
            return res.status(404).json({
                success:"false",
                message:"User not found !"
            })
        }
        
        req.user = user
        next()

    } catch (error) {
        
        console.log(error.message)
        return res.json({success:false,message:error.message})
    }

}

 export const checkAuth = async (req,res)=>{
    return res.json({success:true, user:req.user})
}

