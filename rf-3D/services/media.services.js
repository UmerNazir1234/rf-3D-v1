const storageProvider = require("../providers/storage")

const getSignedUrlForSingleFile = async function(filename,file_type){
    const folder = `uploads/temp`;
    try {
        const { uploadUrl, key } = await storageProvider.getSignedUrl(filename,folder,file_type);
        return {uploadUrl,key};
    } catch (error) {
        throw(error);
    }
}

module.exports = {
    getSignedUrlForSingleFile
}