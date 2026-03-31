import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    username: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
    },
    role: {
        type: String,
        enum: ['admin', 'customer'],
        default: "customer"
    },
    resetOtp: {
        type: String
    },
    OtpExpires: {
        type: Date
    },
    isOtpVerifed: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
})

const User = mongoose.model("User", authSchema)

export default User
