// import multer from 'multer';
// import path from 'path';
// import fs from 'fs';
// import { fileURLToPath } from 'url';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Ensure directories exist
// const folders = ['uploads/docs', 'uploads/photos', 'uploads/idcards'];
// folders.forEach(folder => {
//     if (!fs.existsSync(path.join(__dirname, '../', folder))) {
//         fs.mkdirSync(path.join(__dirname, '../', folder), { recursive: true });
//     }
// });

// // Multer storage
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         let uploadPath = 'uploads/others'; // default

//         if (file.fieldname === 'profilePhoto') uploadPath = 'uploads/photos';
//         else if (file.fieldname === 'idCard') uploadPath = 'uploads/idcards';
//         else if (file.fieldname === 'documents') uploadPath = 'uploads/docs';

//         cb(null, path.join(__dirname, '../', uploadPath));
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + '_' + file.originalname);
//     },
// });

// // File filter
// const fileFilter = (req, file, cb) => {
//     const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
//     if (allowedTypes.includes(file.mimetype)) cb(null, true);
//     else cb(new Error('Invalid file type'), false);
// };

// // Export multer instance
// const upload = multer({ storage, fileFilter });

// export default upload;


const multer = require('multer');
const path = require('path');
const fs = require('fs');

const ensureFoldersExist = (folders) => {
    folders.forEach(folder => {
        if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
    });
};

const createUpload = (fieldsConfig) => {
    const allFolders = ['uploads/photos', 'uploads/idcards', 'uploads/vehicles', 'uploads/others'];
    ensureFoldersExist(allFolders);

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            let uploadPath = 'uploads/others';
            switch (file.fieldname) {
                case 'profilePhoto': uploadPath = 'uploads/photos'; break;
                case 'idCard': uploadPath = 'uploads/idcards'; break;
                case 'vehicleImage': uploadPath = 'uploads/vehicles'; break;
            }
            cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
            const uniqueName = Date.now() + '_' + file.originalname.replace(/\s+/g, '_');
            cb(null, uniqueName);
        }
    });

    const fileFilter = (req, file, cb) => {
        const allowed = ['image/jpeg', 'image/png', 'application/pdf'];
        if (allowed.includes(file.mimetype)) cb(null, true);
        else cb(new Error('Invalid file type: ' + file.mimetype), false);
    };

    return multer({ storage, fileFilter }).fields(fieldsConfig);
};

module.exports = createUpload;
