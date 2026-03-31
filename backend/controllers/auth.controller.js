import sendMail from "../config/sendmail.js"
import genToken from "../config/token.js"
import User from "../models/auth.model.js"
import bcrypt from "bcryptjs"

export const signup = async (req, resp) => {
    try {
        const { username, email, password, role } = req.body
        console.log(req.body)

        if (!username || !email || !password || !role) {
            return resp.status(400).json({ message: "All Field Are Required" })
        }

        const existingEmail = await User.findOne({ email })

        if (existingEmail) {
            return resp.status(400).json({ message: "Email Already exist" })
        }

        const hashpassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            username,
            email,
            password: hashpassword,
            role,
        })

        // const token = await genToken(user._id)
        const token = await genToken(user) // aa role base add karva mate aakho user pass kariyo 6e and aema user._id and user.role tya pass karoyu 6e 

        resp.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return resp.status(200).json({ message: "SignUp successfully", user, token })

    } catch (error) {
        console.log(error)
        return resp.status(400).json({ message: "SignUp error" })
    }
}

export const login = async (req, resp) => {
    try {
        const { username, email, password } = req.body
        console.log(req.body)

        // if (!email || !password) {
        //     return resp.status(400).json({ message: "All fielld are required" })
        // }

        // meaning username or email banene mathi game te ek pan hase to pan login thavase

        const user = await User.findOne({
            $or: [
                { username },
                { email }
            ]
        })

        if (!user) {
            return resp.status(400).json({ message: "User not found" })
        }

        // compare password
        let isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return resp.status(400).json({ message: "incoorect passsword" })
        }

        // let token = await genToken(user._id)
        let token = await genToken(user) // aa role base add karva mate aakho user pass kariyo 6e and aema user._id and user.role tya pass karoyu 6e 

        console.log("Token is : ", token)

        resp.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return resp.status(200).json({ message: "Login Successfully", user, token })
    } catch (error) {
        console.log(error)
        return resp.status(400).json({ message: "Login error" })
    }
}

export const logout = async (req, resp) => {
    try {
        await resp.clearCookie("token")
        return resp.status(200).json({ message: "logout Succssfully" })
    } catch (error) {
        return resp.status(400).json({ message: `LogOut error${error}` })
        // console.log(error) 
    }
}


// forget password

// nodemailer packaage

export const sendOtp = async (req, resp) => {
    try {
        const { email } = req.body
        console.log(req.body)

        const user = await User.findOne({ email })

        if (!user) {
            return resp.status(400).json({ message: "User not found" })
        }

        const otp = Math.floor(1000 + Math.random() * 9000).toString()

        user.resetOtp = otp   // resetOtp ma otp ne push kriyu 6e aa model ma je lakhiyu 6e resetOtp ae 6e.
        user.OtpExpires = Date.now() + 5 * 60 * 1000
        user.isOtpVerifed = false

        await user.save()
        await sendMail(email, otp) // email send karishu and otp send karishu
        return resp.status(200).json({ message: "Otp send successfully", otp })
    } catch (error) {
        console.log(error)
        return resp.status(500).json({ message: "Otp send error", error })
    }
}

export const verifyOtp = async (req, resp) => {
    try {
        const { email, otp } = req.body

        const user = await User.findOne({ email })

        // user nahi hoy, otp khoto hase, and otp expire thai gayo hase to error so karase. 
        if (!user || user.resetOtp != otp || user.OtpExpires < Date.now()) {
            return resp.status(400).json({ message: "Invalid OTP" })
        }

        user.isOtpVerifed = true
        user.resetOtp = undefined
        user.OtpExpires = undefined

        return resp.status(200).json({ message: "OTP verified Successfully " })

    } catch (error) {
        console.log(error)
        return resp.status(500).json({ message: "OTP verified error " })
    }
}

export const resetPassword = async (req, resp) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })

        if (!user || user.isOtpVerifed) {
            return resp.status(400).json({ message: "OTP Verification is Required" })
        }

        const hashpassword = await bcrypt.hash(password, 10)

        user.password = hashpassword
        user.isOtpVerifed = false

        return resp.status(200).json({ message: "Reset Password Successfully" })
    } catch (error) {
        return resp.status(400).json({ message: "ResetPassword error ", error })
        console.log(error)
    }
}