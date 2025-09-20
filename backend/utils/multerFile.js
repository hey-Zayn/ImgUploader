const multer = require('multer');

const fileUpload = multer({ storage: multer.memoryStorage() }).single('image');


module.exports = fileUpload;
