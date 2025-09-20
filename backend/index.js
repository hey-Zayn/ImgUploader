const express = require('express');
const cors = require('cors');
const router = require('./routes/image');
const dotenv = require('dotenv').config();
const port = process.env.PROT;

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/image', router)

app.use((error, req, res, next) => {
    const messge = error.message || 'server error';
    const statuscode = error.statuscode || 500;
    res.status(statuscode).json({
        message: messge
    });
});


app.listen(port, () => {
    console.log(`Server is runing and listening on port ${port}`);

})
