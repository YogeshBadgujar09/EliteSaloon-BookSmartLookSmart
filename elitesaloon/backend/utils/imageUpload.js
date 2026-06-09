
// const multer = require("multer");
// const path = require("path");

// const cloudinary = require("../config/cloudinary");

// const { CloudinaryStorage } = require("multer-storage-cloudinary");

// const storage = new CloudinaryStorage({

//     cloudinary: cloudinary,

//     params: async (req, file) => {

//         let folderName = "elitesalon/others";

//         // Customer
//         if (file.fieldname === "customerProfileImage") {
//             folderName = "elitesalon/customerProfiles";
//         }

//         // Owner Shop Images
//         if (
//             file.fieldname === "ownerShopCertificate" ||
//             file.fieldname === "shopFrontPhoto" ||
//             file.fieldname === "shopInsidePhoto"
//         ) {
//             folderName = "elitesalon/shopImages";
//         }

//         // Services
//         if (file.fieldname === "serviceImages") {
//             folderName = "elitesalon/serviceImages";
//         }

//         // Products
//         if (file.fieldname === "productImages") {
//             folderName = "elitesalon/productImages";
//         }

//         // Staff
//         if (file.fieldname === "staffProfile") {
//             folderName = "elitesalon/staffProfiles";
//         }

//         // Owner Profile
//         if (file.fieldname === "ownerProfileImage") {
//             folderName = "elitesalon/ownerProfiles";
//         }

//         return {
//             folder: folderName,

//             allowed_formats: ["jpg", "png", "jpeg", "webp"],

//             public_id: Date.now() + path.parse(file.originalname).name
//         };
//     }
// });

// const upload = multer({
//     storage: storage
// });

// module.exports = upload;



// // File filter to accept only images
// const fileFilter = (req, file, cb) => {
//     const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
//     const allowedExts = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    
//     const ext = path.extname(file.originalname).toLowerCase();
    
//     if (allowedMimes.includes(file.mimetype) && allowedExts.includes(ext)) {
//         cb(null, true);
//     } else {
//         cb(new Error('Only image files are allowed (jpg, png, gif, webp)'), false);
//     }
// };

// // Configure multer
// const upload = multer({
//     storage: storage,
//     fileFilter: fileFilter,
//     limits: {
//         fileSize: 5 * 1024 * 1024 // 5MB limit
//     }
// });

// module.exports = upload;

const multer = require("multer");
const path = require("path");

const cloudinary = require("../config/cloudinary");

const { CloudinaryStorage } = require("multer-storage-cloudinary");

const storage = new CloudinaryStorage({

    cloudinary: cloudinary,

    params: async (req, file) => {

        let folderName = "elitesalon/others";

        // Customer
        if (file.fieldname === "customerProfileImage") {
            folderName = "elitesalon/customerProfiles";
        }

        // Owner Shop Images
        if (
            file.fieldname === "ownerShopCertificate" ||
            file.fieldname === "shopFrontPhoto" ||
            file.fieldname === "shopInsidePhoto"
        ) {
            folderName = "elitesalon/shopImages";
        }

        // Services
        if (file.fieldname === "serviceImages") {
            folderName = "elitesalon/serviceImages";
        }

        // Products
        if (file.fieldname === "productImages") {
            folderName = "elitesalon/productImages";
        }

        // Staff
        if (file.fieldname === "staffProfile") {
            folderName = "elitesalon/staffProfiles";
        }

        // Owner Profile
        if (file.fieldname === "ownerProfileImage") {
            folderName = "elitesalon/ownerProfiles";
        }

        return {
            folder: folderName,

            allowed_formats: ["jpg", "png", "jpeg", "webp"],

            public_id:
                Date.now() + "-" + path.parse(file.originalname).name,
        };
    },
});

const upload = multer({
    storage: storage,
});

module.exports = upload;