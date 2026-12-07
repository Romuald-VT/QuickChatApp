import User from "../models/user.js"
import Message from "../models/message.js"
import cloudinary from "../lib/cloudinary.js"
import {io,userSocketMap} from '../server.js'

export const getUserForSideBar = async (req,res)=>{
    try{
        const userId = req.user._id
        const filteredUser = await User.find({_id:{$ne:userId}}).select("-password")

        const unseenMessage = {}
        const promises = filteredUser.map(async(items) =>{
            const message = await Message.find({senderId:items._id,receiverId:userId,seen:false})

            if(message.length>0)
            {
                unseenMessage[items._id] = message.length
            }
        })
        await Promise.all(promises)

        return res.json({success:true,users:filteredUser,unseenMessage:unseenMessage})
    }
    catch(error)
    {
        console.log(error.message)
        return res.json({
            success:false,
            message:error.message
        })
    }
}

export const getMessage = async(req,res)=>{

    try {
        const {id:selectedUserId} = req.params
        let myId =req.user._id

        const messages = await Message.find({
            $or:[
                {senderId:myId,receiverId:selectedUserId},
                {senderId:selectedUserId,receiverId:myId},
            ]
        })
        await Message.updateMany({senderId:selectedUserId,receiverId:myId},{seen:true})
        console.log
        return res.json({
            success:true,
            messages:messages
        })
    } catch (error) {
        console.log(error.message)
        return res.json({
            success:false,
            message:error.message
        })
    }
}

export const markMessageAsSeen = async(req, res)=>{
    try {

        const {id} = req.params()
        await Message.findByIdAndUpdate(id,{seen:true})
        return res.json({success:true})
    } catch (error) {

        console.log(error.message)
        return res.json({
            success:false,
            message:error.message,
        })
        
    }
}

export const sendMessages = async (req,res)=>{
    try {
        const {text,image} = req.body
        const receiverId = req.params.id
        const senderId = req.user._id
        
        let imageUrl;
        if(image)
        {
            const uploadResponse = await cloudinary.uploader.upload(image)
            imageUrl = uploadResponse.secure_url;
        }
        const messageModel = await Message.create({
            senderId,
            receiverId,
            image:imageUrl,
            text

        })
        const receiverSocketId = userSocketMap[receiverId]
        if(receiverSocketId)
        {
            io.to(receiverSocketId).emit('newMessage',messageModel)
        }
        return res.json({
            success:true,
            message:messageModel
        })

    } catch (error) {

         console.log(error.message)
         return res.json({
            success:false,
            message:error.message
         })
    }
}