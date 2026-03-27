import express from "express"
import connectDB from "./config/db.js"
import dotenv from 'dotenv'
import authRouter from "./routes/auth.routes.js"
import musicRouter from "./routes/music.routes.js"
import cookieParser from "cookie-parser";
dotenv.config()

const app = express()

app.use(cookieParser());
app.use(express.json())
app.use("/api/auth", authRouter)
app.use("/api/music", musicRouter)

const port = process.env.PORT || 8080
app.listen(port, () => {
    console.log(`Server is Started ${port}`)
    connectDB()
})