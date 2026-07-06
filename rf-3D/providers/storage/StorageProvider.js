class StorageProvider {

    /*
    * Params - type
    * - Cloudinary required resource_type i.e auto, raw etc.
    * - S3 required ContentType i.e image/jpeg, image/png etc.
    **/
    async upload(filename,folder,stream,resource_type,content_type){
        throw new Error("upload() must be implemented")
    }
    async uploadFromUrl(filename,folder,fileUrl, resource_type ,content_type){
        throw new Error("uploadFromUrl() not implemented")
    }

    async getSignedUrl(filename,folder,file_type,session_id){
        throw new Error("getSignedUrl() not implemented");
    }

    async rename(folder,key,newKey){
        throw new Error("rename() not implemented")
    }

    async delete(id) {
        throw new Error("delete() not implemented");
    }

    async fetchDetails(url) {
        throw new Error("fetchDetails() not implemented")
    }
}

module.exports = StorageProvider;