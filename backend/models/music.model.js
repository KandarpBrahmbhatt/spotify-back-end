import mongoose from "mongoose";

const musicSchema = new mongoose.Schema({
    url: {
        type: String
    },
    title: {
        type: String
    },
    // kaya customer(admin) ae aa xreate kariyu 6e aena mate aano use thay 6e
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User" // user model ma je collection nu name hoy ae same name lakhavanu 6e "User",UserSceema vadu user lakhavanu 6e.
    }
}, {
    timestamps: true
})

const Music = mongoose.model("Music", musicSchema)

export default Music