const upload = require("../utils/upload");

const uplaodFile = async (req, res, next) => {
  const result = await upload(req.file);

    res.status(200).json({
        message: "success",
        result
    })
}


module.exports = uplaodFile;