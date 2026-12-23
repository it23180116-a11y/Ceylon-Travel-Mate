const express = require('express');
const { createPackage, getPackages, getPackageById, updatePackage, deletePackage } = require('../controllers/packageController.js');
const { uploadPackageImage } = require('../config/cloudinary.js');
const { verifyToken } = require('../middleware/authMiddleware.js');

const router = express.Router();

// Allow max 5 images
router.post('/', verifyToken, uploadPackageImage.array('images', 5), createPackage);
router.get('/', getPackages);
router.get('/:id', getPackageById);
router.put('/:id', verifyToken, uploadPackageImage.array('images', 5), updatePackage);
router.delete('/:id', verifyToken, deletePackage);

module.exports = router;
