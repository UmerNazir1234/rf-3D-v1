const express = require("express");
const {
    verifiedFunction: ensureAuth,
    checkAdmin
  } = require('./verifyJwtToken');

const router = express.Router();

const {addArea,getAll,removeArea,getArea,updateArea} = require('../controllers/areasController')

/* GET home page. */
router.get('/area/:id',getArea).get('/all',getAll).post("/add", [ensureAuth, checkAdmin] ,addArea).get("/delete/:id",[ensureAuth, checkAdmin], removeArea).put('/update',ensureAuth,updateArea);

module.exports = router;