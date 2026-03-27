import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'
const uplodOnCloudinary = async (filePath) => {

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });

    try {

        // koi filePath nahi hoy to return null karase.
        if (!filePath) {
            return null
        }

        // upload the image
        const uploadResult = await cloudinary.uploader.upload(filePath, { resource_type: "auto" })

        return uploadResult.secure_url
    } catch (error) {
        fs.unlinkSync(filePath) // error aave to pan filepath ne delete kari dese.
        console.log(error)
        console.log(error)
    }
}

export default uplodOnCloudinary