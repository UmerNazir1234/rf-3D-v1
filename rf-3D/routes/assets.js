const router = require('express').Router();
const { getSignedUrl } = require('../controllers/filesController');

router.post('/storage/signed-url', getSignedUrl)

module.exports = router;