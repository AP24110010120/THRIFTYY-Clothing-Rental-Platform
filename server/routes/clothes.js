const express = require('express');
const router = express.Router();
const {
  getClothes,
  getClothById,
  createCloth,
  updateCloth,
  deleteCloth,
} = require('../controllers/clothController');
const { protect, adminOnly } = require('../middleware/auth');
const multer = require('multer');
const fs = require('fs');

// Create uploads directory if it doesn't exist
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir + '/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

router.get('/', getClothes);
router.get('/:id', getClothById);
router.post('/', protect, adminOnly, upload.single('image'), createCloth);
router.put('/:id', protect, adminOnly, upload.single('image'), updateCloth);
router.delete('/:id', protect, adminOnly, deleteCloth);

module.exports = router;
