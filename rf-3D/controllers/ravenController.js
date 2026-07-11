const RavenModel = require('../models/Raven');
const { handleBusboyUploads } = require('../services/busboy.services');
const { normalizeScenesForPersistence } = require('../helpers/ravenWorkflow');

const setNoStoreHeaders = (res) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
};

const getRaven = async function(req,res){
    const {id} = req.params;
    const {password} = req.query;
    try{
        setNoStoreHeaders(res);
        const raven = await RavenModel.findById(id).select('+sharePassword');
        if (!raven) {
            return res.status(404).json({ status: false, message: "Raven not found" });
        }

        let isOwner = false;
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(' ')[1];
        if (token) {
            try {
                const jwt = require('jsonwebtoken');
                const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
                const User = require('../models/User');
                const user = await User.findById(decoded._id);
                if (user && user.tokenVersion === decoded.tokenVersion) {
                    isOwner = true;
                }
            } catch (e) {
                // Ignore invalid tokens for public view
            }
        }

        if (raven.isPasswordProtected && !isOwner) {
            if (!password) {
                return res.json({
                    status: true,
                    isPasswordProtected: true,
                    raven: {
                        _id: raven._id,
                        title: raven.title,
                        isPasswordProtected: true
                    }
                });
            }
            const bcrypt = require('bcryptjs');
            const match = await bcrypt.compare(password, raven.sharePassword);
            if (!match) {
                return res.status(200).json({ status: false, incorrectPassword: true, message: "Incorrect password. Please try again." });
            }
        }

        const ravenObj = raven.toObject();
        delete ravenObj.sharePassword;
        return res.json({ status:true, raven: ravenObj });
    } catch (err) {
        return res.status(400).json({ status:false, message: err.message });
    }
}

const protectRaven = async function(req, res) {
    const { id } = req.params;
    const { password, isProtected } = req.body;
    try {
        setNoStoreHeaders(res);
        const updateFields = {};
        if (isProtected) {
            if (!password) {
                return res.status(400).json({ status: false, message: "Password is required" });
            }
            const bcrypt = require('bcryptjs');
            const salt = await bcrypt.genSalt(10);
            updateFields.sharePassword = await bcrypt.hash(password, salt);
            updateFields.isPasswordProtected = true;
        } else {
            updateFields.sharePassword = null;
            updateFields.isPasswordProtected = false;
        }
        const raven = await RavenModel.findByIdAndUpdate(id, updateFields, { new: true });
        return res.json({ status: true, raven });
    } catch (err) {
        return res.status(400).json({ status: false, message: err.message });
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
    addFile,
    protectRaven
}