import jwt from "jsonwebtoken"


export const generateUserToken = (userId) =>{

    return jwt.sign({userId},process.env.JWT_SECRET)
    
}