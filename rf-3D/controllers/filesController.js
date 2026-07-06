const { getSignedUrlForSingleFile } = require("../services/media.services");

async function getSignedUrl(req,res){
    try {
        const body = req.body || {};
        const filename = body.filename || body.fileName || body.name;
        const fileType = body.file_type || body.fileType || body.type || 'application/octet-stream';

        if (!filename) {
            return res.status(400).json({ status: false, message: 'A filename is required.' });
        }

        const {uploadUrl,key} = await getSignedUrlForSingleFile(filename,fileType);
        return res.status(200).json({
            status: true,
            uploadUrl,
            publicUrl: `https://files.rfarchitects.design/${key}`,
            key
        })
    } catch (error) {
        console.error(error);
        return res.status(400).json({status: false, message: error.message || 'Unable to generate upload URL.'});
    }
}

module.exports = {
    getSignedUrl
}