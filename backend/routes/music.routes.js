import exprees from "express"
import isAuth from "../middalware/auth.middalware.js"
import { createAlbum, createmusic, getAllAlbum, getAllMusic } from "../controllers/music.controller.js"
import upload from "../middalware/multer.middalware.js"

const musicRouter = exprees.Router()

musicRouter.post("/create", isAuth, upload.single("audio"), createmusic)
musicRouter.post("/album", isAuth, createAlbum)
musicRouter.get("/getAllMusic", isAuth, getAllMusic)
musicRouter.get("/getAllAlbum", isAuth, getAllAlbum)

export default musicRouter