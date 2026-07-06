import mernDashApi from "./apiUtils"

export const getSourceValues =async (source)=>{
    return await mernDashApi.get('/api/filters/sources/'+source);
}

export const getFilter = async (id)=>{
    return await mernDashApi.get('/api/filters/'+id);
}

export const sanitizeFilter = async (id,source) =>{
    return await mernDashApi.get('/api/filters/sanitize/'+source+'/'+id);
}

export const updateFilter = async (id,formData)=>{
    return await mernDashApi.post('/api/filters/update/'+id,formData)
}

export const removeFilter = async (id)=>{
    return await mernDashApi.get('/api/filters/delete/'+id);
}

export const getAllFilters = async ()=>{
    return await mernDashApi.get('/api/filters/all')
}

export const searchProducts = async ({name=null,collection=null,tag=null,status=null,type=null,page,limit})=>{
    let formData = new FormData()
    formData.append('name',name);
    formData.append('collection',collection);
    formData.append('tag',tag);
    formData.append('status',status)
    formData.append('type',type)
    const url = `/api/products/search?page=${page}&limit=${limit}`;
    return await mernDashApi.post(url,formData,{
        headers: {
            'Content-Type': 'application/json',
        }
    })
}

export const searchPhotoRequirementsPages = async ({title=null,country=null,page,limit})=>{
    let formData = new FormData();
    formData.append('title',title);
    formData.append('country',country);
    const url = `/api/photoRequirementsPages/search?page=${page}&limit=${limit}`;
    return await mernDashApi.post(url,formData,{
        headers: {
            'Content-Type': 'application/json',
        }
    })

}

export const updateImageAsset = async ({id,name,alt})=>{
    try {
        let formData = new FormData()
        formData.append('alt',alt)
        formData.append('id',id)
        formData.append('name',name)
  
        return await mernDashApi.put('/api/imageAssets/update',formData,{
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });
    } catch (error) {
        console.log("Error",error);
        throw error;
    }
}

export const getSignedUrl = async (file) => {
    try {
        const {data} = await mernDashApi.post('/api/assets/storage/signed-url',{
            filename: file.name,
            file_type: file.type
        },{
            headers: {
                "Content-Type": "application/json"
            }
        });

        const {uploadUrl,publicUrl,key} = data;
        return {uploadUrl,publicUrl,key}
    } catch (error) {
        console.error(error);
        return null;
    }
}

export const uploadFileToR2 = async(file,uploadUrl, onprogress, signal) => {
    return new Promise((resolve,reject)=>{
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", uploadUrl);
        xhr.setRequestHeader("Content-Type", file.type);

        xhr.upload.addEventListener("progress", (event) => {
            if(event.lengthComputable){
                const percent = Math.round((event.loaded/event.total)*100);
                onprogress(percent);
            }
        });

        xhr.onload = () => {
            if(xhr.status === 200) resolve(true);
            else reject(new Error(`Upload failed: ${xhr.status}`));
        };

        xhr.onabort = () => reject(new Error("aborted"));
        signal?.addEventListener("abort", () => xhr.abort());

        xhr.onerror = () => reject(new Error("Network error during upload"));
        xhr.send(file);
    });
}