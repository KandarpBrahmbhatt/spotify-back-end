import mongoose from 'mongoose'

const albumSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    musics: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Music"
    }],
    // kaya admin ae create kariyu 6e ae admin ni details pan aapavani rese.
    admin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Music"
    }
}, {
    timestamps: true
}
)

const Album = mongoose.model("Album", albumSchema)

export default Album    