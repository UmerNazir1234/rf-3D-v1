const AWS = require('aws-sdk');

const sharp = require('sharp')
const { PassThrough } = require('stream');
const StorageProvider = require('./StorageProvider');

class R2Provider extends StorageProvider {
    constructor({ bucket }){
        super();
        this.bucket = bucket;

        this.r2 = new AWS.S3({
            endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
            region: 'auto',
            signatureVersion: 'v4',
            s3ForcePathStyle: false,
            computeChecksums: true,
            correctClockSkew: true,
            secretAccessKey: process.env.R2_SECRET_KEY,
            accessKeyId: process.env.R2_ACCESS_KEY
        })
    }

    async getSignedUrl(filename,folder,file_type){
        const uniqueKey = `${folder}/${Date.now()}-${filename}`;
        console.log("Key",uniqueKey,filename)
        try {
            const params = {
                Bucket: this.bucket,
                Key: uniqueKey,
                Expires: 600, // 10 minutes
                ContentType: file_type
            }

            const uploadUrl = await this.r2.getSignedUrlPromise("putObject",params);
            return { uploadUrl, key: uniqueKey};
        } catch (error) {
            throw error;
        }
    }

    async upload(filename,folder,stream,resource_type,content_type){
        try {
            const uniqueKey = `${folder}/${Date.now()}-${filename}`;
            const transformer = sharp();
            const streamForR2 = new PassThrough();
            const streamForSharp = new PassThrough();

            stream.on('error',(err) => {
                console.error("Incoming stream error:", err.message);
            });
            streamForSharp.on('error', (err) => {
                console.error('Sharp stream error:', err.message);
            });
            streamForR2.on('error', (err) => {
                console.error('S3 stream error:', err.message);
            });


            //Start piping immediately
            stream.pipe(streamForR2); // this feeds sharp
            stream.pipe(streamForSharp); // this feeds R2


            // Get metadata promise
            const metadataPromise = new Promise((resolve)=>{
                streamForSharp
                    .pipe(transformer)
                    .metadata()
                    .then(resolve)
                    .catch((err)=>{
                        console.warn("Could not extract metadata via sharp",err.message);
                        resolve({});
                    })
            });

            const uploadParams = {
                Bucket: this.bucket,
                Key: uniqueKey,
                Body: streamForR2,
                ContentType: content_type
            };

            const [result,metadata] = await Promise.all([
                this.r2.upload(uploadParams).promise(),
                metadataPromise
            ])
            // console.log("Metadata",result,metadata)

            return {
                url: result.Location,
                id: result.Key,
                original_filename: filename,
                resource_type: content_type,
                format: metadata?.format || '',
                bytes: metadata?.size || 0,
                width: metadata?.width || 0,
                height: metadata?.height || 0
            }
        } catch (error) {
            console.log("Error...",error,error.message)
            return {
                url: null,
                id: null,
                original_filename: '',
                resource_type: null,
                format: '',
                bytes: 0,
                width: 0,
                height: 0
            }
        }
    }

    async delete(id) {
        const params = {
            Bucket: this.bucket,
            Key: id
        }

        return this.r2.deleteObject(params).promise();
    }
}

module.exports = R2Provider;