const router = require('express').Router();
const { createRaven, updateRaven, getRaven, getRavens, deleteRaven, addFile } = require('../controllers/ravenController');
const {
  verifiedFunction: ensureAuth,
  checkAdmin
} = require('./verifyJwtToken');


router.get('/all',getRavens)
.post('/create', createRaven)
.post('/update/:id',updateRaven)
.delete('/:id',deleteRaven)
.get('/:id',getRaven)
.post('/file/add',addFile);

module.exports = router;
