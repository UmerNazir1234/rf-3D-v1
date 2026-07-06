const cloudinary = require('cloudinary').v2;
const {extractPublicId} = require('cloudinary-build-url');
const dotenv = require('dotenv');
const fs = require('fs')

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
})

exports.uploads = async (file,folder) => {
    console.log("File>>",file?.name)
    try {
        const result = await cloudinary.uploader.upload(file.tempFilePath,{
            resource_type: "auto",
            folder: folder,
            use_filename: true,
            unique_filename: true,
            filename_override: decodeURIComponent(file.name)
        })
        return {
            url: result.url,
            id: result.public_id
        }
    } catch (error) {
        console.log("Cloudinary Error>>",error);
        throw error;
    } finally{
        fs.unlink(file.tempFilePath,(()=>{}))
    }
}

exports.productPropertiesUploads = async (file,folder) => {
    return new Promise((resolve,reject) => {
        cloudinary.uploader.upload(file.tempFilePath,{
            resource_type: "auto",
            folder: folder,
            use_filename: true,
            unique_filename: true,
            filename_override: decodeURIComponent(file.name)
        }).then((result)=>{
            resolve({
                url: result.url,
                id: result.public_id
            })
            fs.unlink(file.tempFilePath,(()=>{}))
        }).catch((err)=>{
            console.log("Cloudinary Error>>",err)
            reject({...err,file})
        })
    })
}

exports.cvUploads = async (file,folder) => {
    return new Promise(resolve => {
        cloudinary.uploader.upload(file.tempFilePath,{
            resource_type: "raw",
            folder: folder,
            use_filename: true,
            unique_filename: true,
            filename_override: file.name
        }).then((result)=>{
            resolve({
                url: result.url,
                id: result.public_id
            })
        }).finally(()=>{
            fs.unlink(file.tempFilePath,(()=>{}))
        })
    })
}

exports.cvDelete = async (id) => {
    return new Promise(resolve => {
        cloudinary.uploader.destroy(id,{
            resource_type: 'raw'
        }).then((value)=>{
            resolve(value.result)
        })
    })
}

exports.delete = async (id) => {
    return new Promise(resolve => {
        cloudinary.uploader.destroy(id).then((value)=>{
            resolve(value.result)
        })
    })
}

exports.fetchDetails = async(url) => {
    return new Promise((resolve,reject) => {
        cloudinary.uploader.explicit(url, {type: 'fetch'}).then(result=>{
            result.public_id = extractPublicId(result.url);
            resolve(result)
        }).catch((error)=>{
            reject(error)
        })
    })
}

exports.uploadStream = (filename,folder,callback) => {
    return cloudinary.uploader.upload_stream({
        resource_type: 'auto',
        folder,
        use_filename: true,
        unique_filename: true,
        filename_override: decodeURIComponent(filename)
    },callback)
}

exports.cloudinary = cloudinary