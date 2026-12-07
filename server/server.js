import express from "express";
import cors from 'cors'
import http from 'http'
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import {Server} from 'socket.io'

//cree l'application express et le serveur http
const app = express()
const server = http.createServer(app)


//initialise le serveur socket.io
export const io = new Server(server,{
    cors:{origin:"*"}
})

//stockage des utilisateurs en ligne

export const userSocketMap = {}

//gestionnaire de connexion socket.io
io.on("connection",(socket)=>{
    const userId = socket.handshake.query.userId
    console.log("User Connected: ",userId)
    if(userId) userSocketMap[userId] = socket.id

    //emmetre les utilisateurs en line pour tous les utilisateurs connectes
    io.emit("getOnlineUsers",Object.keys(userSocketMap))

    socket.on('disconnect',()=>{
        console.log('disconnected user: ',userId)
        delete userSocketMap[userId]
        io.emit("getOnlineUsers",Object.keys(userSocketMap))
    })
})

app.use(express.json({limit:'4mb'}))
app.use(cors())
app.use('/api/status',(req,res)=>{res.send("Server is On !")})

app.use('/api/auth',userRouter)
app.use("/api/messages",messageRouter)

await connectDB()
const port  = process.env.SERVER_PORT || 4004
server.listen(port ,()=>{
    console.log("server is running at ",port)
})
