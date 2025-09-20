const cloudinary = require('./cloudinary');
const streamifier = require('streamifier')

const upload = (file) => {
    return new Promise((resolve, reject) => {
        let stream = cloudinary.uploader.upload_stream({
        folder: 'testing',
        transformation: [{ width: 800, hieght: 800, crop: 'limit' }],
    },(error, result) => {
            if (error) {
                return reject(error);
            } else {
                return resolve(result);
            }
        })
        streamifier.createReadStream(file.buffer).pipe(stream);

    })
}


module.exports = upload
