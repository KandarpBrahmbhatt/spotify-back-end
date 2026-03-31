import express from 'express'
import { login, logout, resetPassword, sendOtp, signup, verifyOtp } from '../controllers/auth.controller.js'

const authRouter = express.Router()

authRouter.post("/signup", signup)
authRouter.get("/login", login)
authRouter.post("/logout", logout) //logout changes server state more secure than GET
authRouter.post("/sendotp", sendOtp)
authRouter.post("/verifyOtp", verifyOtp)
authRouter.post("/resetPassword", resetPassword)


export default authRouter