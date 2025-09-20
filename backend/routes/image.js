const express = require('express');
const uplaodFile = require('../controller/fileupload');
const router = express.Router();
// const {mulaterFile} =  require('.');

const fileUpload = require('../utils/multerFile');


router.post('/upload', fileUpload,uplaodFile);

module.exports = router;