const fs = require('fs');
const os = require('os');
const path = require('path')
const pLimit = require('p-limit')
const busboy = require('busboy');

const storageProvider = require('../providers/storage');
const { getResourceTypeFromMime } = require('../helpers/generals');
const { randomUUID } = require('crypto');

const handleBusboyUploads = (req, { concurrency = 5, folder = 'uploads' } = {}) => {
    return new Promise((resolve, reject) => {
        const bb = busboy({ headers: req.headers });
        const fields = {};
        const limit = pLimit(concurrency);
        const uploadTasks = [];

        bb.on('field', (fieldname, val) => {
            if (fields[fieldname]) {
                if (Array.isArray(fields[fieldname])) {
                    fields[fieldname].push(val);
                } else {
                    fields[fieldname] = [fields[fieldname], val];
                }
            } else {
                fields[fieldname] = val;
            }
        })


        bb.on('file', (fieldname, stream, fileInfo, encoding, mimetype) => {
            const contentType = fileInfo?.mimeType || mimetype || 'application/octet-stream';
            const resource_type = getResourceTypeFromMime(contentType);
            const filename = fileInfo?.filename && fileInfo.filename.replace(/\s+/g, '_');
            const task = limit(async () => {
                try {
                    const result = await storageProvider.upload(filename, folder, stream, resource_type, contentType);
                    return {
                        fieldname,
                        url: result.url,
                        id: result.id,
                        name: fileInfo?.filename,
                        resource_type: result.resource_type,
                        format: result.format,
                        bytes: result.bytes,
                        width: result.width,
                        height: result.height,
                        aspect_ratio: (result.width / result.height).toFixed(3)
                    }
                } catch (error) {
                    console.error('Upload error.', error);
                    throw {
                        ...error,
                        fieldname,
                        url: null,
                        id: null,
                        name: fileInfo?.filename,
                        format: '',
                        bytes: 0,
                        resource_type: null,
                        width: 0, height: 0,
                        aspect_ratio: 0
                    };
                }
            });

            uploadTasks.push(task);
        })

        bb.on('finish', async () => {
            try {
                const settled = await Promise.allSettled(uploadTasks);
                const uploaded = settled.map(result => {
                    if (result.status === 'rejected') console.log(result.reason)
                    return result.status === 'fulfilled' ? result.value : { error: true, name: result.reason?.name, message: result.reason?.message || 'Upload failed' };
                })
                resolve({ uploaded, fields })
            } catch (error) {
                reject(error);
            }
        })

        bb.on('error', reject)

        req.pipe(bb)
    })
}

const handleBusboyFiles = (req) => {
    return new Promise((resolve, reject) => {
        const bb = busboy({ headers: req.headers });
        const fields = {};
        const files = [];
        const tasks = [];

        bb.on('field', (fieldname, val) => {
            if (fields[fieldname]) {
                if (Array.isArray(fields[fieldname])) {
                    fields[fieldname].push(val);
                } else {
                    fields[fieldname] = [fields[fieldname], val];
                }
            } else {
                fields[fieldname] = val;
            }
        })

        bb.on('file', (fieldname, stream, fileInfo, encoding, mimetype) => {
            const tempPath = path.join(os.tmpdir(), `${randomUUID().slice(0, 8)}-${fileInfo?.filename}`);
            const writeStream = fs.createWriteStream(tempPath);

            const task = new Promise((res, rej) => {
                stream.pipe(writeStream);

                writeStream.on('finish', () => {
                    files.push({
                        fieldname,
                        name: fileInfo?.filename,
                        path: tempPath,
                        memetype: fileInfo?.mimeType,

                    })
                    res();
                })

                writeStream.on('error', rej);
                stream.on('error', rej);
            })

            tasks.push(task);
        })

        bb.on('finish', async () => {
            try {
                await Promise.all(tasks);
                resolve({ files, fields })
            } catch (error) {
                reject(error);
            }
        })

        bb.on('error', reject)

        req.pipe(bb)
    })
}

module.exports = {
    handleBusboyUploads,
    handleBusboyFiles
}