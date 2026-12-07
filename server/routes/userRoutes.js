import express from 'express'
import { login, signUp, updateUserProfile } from '../controller/userController.js'
import { checkAuth, protectUserRoute } from '../middleware/auth.js'


const userRouter = express.Router()

userRouter.post('/login',login)
userRouter.post('/signup',signUp)
userRouter.put('/update-profile',protectUserRoute,updateUserProfile)
userRouter.get('/check',protectUserRoute,checkAuth)

export default userRouter