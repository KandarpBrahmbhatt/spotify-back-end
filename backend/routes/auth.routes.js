import express from 'express'
import { login, logout, signup } from '../controllers/auth.controller.js'

const authRouter = express.Router()

authRouter.post("/signup", signup)
authRouter.get("/login", login)
authRouter.post("/logout", logout) //logout changes server state more secure than GET


export default authRouter