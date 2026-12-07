import e from "express";
import { protectUserRoute } from "../middleware/auth.js";
import { getMessage, getUserForSideBar, markMessageAsSeen, sendMessages } from "../controller/messageController.js";

const messageRouter = e.Router()

messageRouter.get('/users',protectUserRoute,getUserForSideBar)
messageRouter.get('/:id',protectUserRoute,getMessage)
messageRouter.put('mark/:id',markMessageAsSeen)
messageRouter.post('/send/:id',protectUserRoute,sendMessages)

export default messageRouter