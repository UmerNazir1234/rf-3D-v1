const RavenModel = require('../models/Raven');
const { handleBusboyUploads } = require('../services/busboy.services');
const { normalizeScenesForPersistence } = require('../helpers/ravenWorkflow');

const getRaven = async function(req,res){
    const {id} = req.params;
    try{
        const raven = await RavenModel.findById(id)

        return res.json({ status:true, raven });
    } catch (err) {
        return res.status(400).json({ status:false, message: err.message });
    }
}

const getRavens = async function(req,res){
    try{
        const ravens = await RavenModel.find({ isDraft: { $ne: true } }).sort({ createdAt: -1 })

        return res.json({ status:true,ravens });
    } catch (err) {
        return res.status(400).json({ status:false,message: err.message });
    }
}

const createRaven = async function(req,res){
    try{
        const defaultRaven = {
            title: "Untitled Raven",
            isDraft: true,
            scenes: [],
            default: {
                "firstScene": "scene1",
                "author": "RF Tech",
                "autoLoad": true,
                "type": "equirectangular",
                "sceneFadeDuration": 1000,
                "showControls": false
            }
        }
        const raven = await RavenModel.create(defaultRaven)
        const ravens = await RavenModel.find({ isDraft: { $ne: true } }).sort({ createdAt: -1 });

        return res.json({ status:true, raven,ravens });
    } catch (err) {
        return res.status(400).json({status:false,message: err.message });
    }
}

const updateRaven = async function(req,res){
    const {id} = req.params;
    const raven = req.body || {};
    try{
        const normalizedScenes = normalizeScenesForPersistence(raven.scenes || []);
        const updatedRaven = await RavenModel.findOneAndUpdate(
            {_id:id},
            {
                title: raven.title || 'Untitled Raven',
                default: raven.default || {},
                scenes: normalizedScenes,
                isDraft: false
            },
            {new:true}
        )

        return res.json({ status: true, raven:updatedRaven });
    } catch (err) {
        return res.status(400).json({ status:false,message: err.message });
    }
}

const addFile = async function(req,res){
    const {uploaded, fields} = await handleBusboyUploads(req,{concurrency: 5, folder:'uploads'});

    try {
        // const {result,fields} = await uploadFileToCloudinary(req,"Ravens");
        // if(!result) throw('File is missing!')
        
        // return res.status(200).json({status: true, file:{
        //     url: result.secure_url,
        //     id: result.public_id
        // }});
        if(uploaded[0]){
            const result = uploaded[0];
            const publicUrl = result?.id
                ? `https://files.rfarchitects.design/${result.id}`
                : (result?.url || '');
            return res.status(200).json({
                status: true,
                file: {
                    url: publicUrl,
                    id: result?.id || ''
                }
            }) 
        }else{
            throw new Error("Failed to upload file!");
        }
  
    } catch (error) {
        console.log("ERROR",error)
        return res.status(400).json({status: false, messsage: error.message});
    }
}


const deleteRaven = async function(req,res){
    const {id} = req.params;
    try{
        await RavenModel.findByIdAndDelete(id)
        const ravens = await RavenModel.find({ isDraft: { $ne: true } }).sort({ createdAt: -1 })
        return res.json({ status:true,ravens,message:"Raven removed successfully!" });
    } catch (err) {
        return res.status(400).json({ status:false,message: err.message });
    }
}

module.exports = {
    getRaven,
    updateRaven,
    getRavens,
    createRaven,
    deleteRaven,
    addFile
}