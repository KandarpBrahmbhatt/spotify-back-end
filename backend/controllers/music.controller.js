import uplodOnCloudinary from "../config/cloudinary.js";
import Album from "../models/album.model.js";
import Music from "../models/music.model.js";

export const createmusic = async (req, resp) => {
    try {

        const { title } = req.body;
        // const file = req.file

        let fileUrl = ""
        if (req.file) {
            const cloudinaryResopnse = await uplodOnCloudinary(req.file.path)
            fileUrl = cloudinaryResopnse
        }

        const newmusic = await Music.create({
            // title,
            // url: imageUrl
            title,
            url: fileUrl,
            customer: req.userId
        })

        // populate username & email => aano use jyare user image create kare tyare aenu username and email pan show thay aena mate aa lakhiyu 6e.
        const musicWithUser = await Music.findById(newmusic._id)
            .populate("customer", "username email")

        // return resp.status(200).json({ message: "music created", newmusic })
        return resp.status(200).json({ message: "music created", musicWithUser })
    } catch (error) {
        console.log(error)
        return resp.status(400).json({ message: "music created error", error })
    }
}

export const createAlbum = async (req, resp) => {
    try {
        const { title, admin, musics } = req.body

        const album = await Album.create({
            // id: Album.id,
            title,
            admin: req.userId,
            musics: musics
        })

        return resp.status(201).json({ message: "Album created Successfully", album })
    } catch (error) {
        console.log(error)
        return resp.status(400).json({ message: "Album created error", error })
    }
}


export const getAllMusic = async (req, resp) => {
    try {
        // .populate no use badhi information shoow karava mate thay 6e kaya username and email  this create karelu hatu ae badhi information fatech karva mate use thay 6e.

        // .skip(1) => .skip ma jetali pan value lakhishu aetali value pachi ni value show thase if 10 write then  first 10 skip and 11 pachi ni limit 5 6e to 11 to 15 show thase
        // and total 12 reord store hoy mongodb ma and jo ae total value skip ma lakhi do to [] 0 value shoow thase badha skip thai jase.
        const music = await Music.find().skip(1).limit(5).populate("customer", "username email role")

        return resp.status(200).json({ message: "All music fetched", music, totalCount: music.length })
    } catch (error) {
        console.log(error)
        return resp.status(400).json({ message: "All music are not fetched error", error })
    }
}


export const getAllAlbum = async (req, resp) => {
    try {
        const album = await Album.find()

        return resp.status(200).json({ message: "Get All the album", album, totalCount: album.length })
    } catch (error) {
        console.log(error)
        return resp.status(400).json({ message: "Get All the album error", error })
    }
}