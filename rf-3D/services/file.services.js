const cloudinary = require('cloudinary').v2;
const {extractPublicId} = require('cloudinary-build-url');
const dotenv = require('dotenv');
const fs = require('fs')
const Busboy = require('busboy');

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
})

exports.uploadFileToCloudinary = async (req, folder = "uploads") => {
    return new Promise((resolve,reject) => {
        const busboy = Busboy({headers: req.headers });
        const fields = {};
        let uploadPromise = null;

        // Handle regular form fields
        busboy.on("field", (fieldname, val) => {
            fields[fieldname] = val;
        })

        busboy.on("file", (fieldname, file, info)=>{
            const {filename,encoding,mimeType} = info;
            uploadPromise = new Promise((res,rej)=>{
                const stream = cloudinary.uploader.upload_stream(
                    {
                        folder,
                        resource_type: "auto",
                        use_filename: true,
                        unique_filename: true,
                        filename_override: decodeURI(filename.split(".")[0])
                    },
                    (error, result) => {
                        if(error) return rej(error);
                        res(result)
                    }
                );
                file.pipe(stream);
            });
        });

        busboy.on("finish", async () => {
            try {
                if(!uploadPromise){
                    return reject(new Error("No file uploaded"));
                }

                const result = await uploadPromise;
                resolve({result, fields});
            } catch (error) {
                reject(error)
            }
        });

        req.pipe(busboy);
    });
}