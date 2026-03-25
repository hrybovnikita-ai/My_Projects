const express = require('express');
const multer = require('multer');
const path = require('path');
const { list, getById, upload, remove } = require('../controllers/videoController');
const { authMiddleware } = require('../middleware/authMiddleware');

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) =>
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${path.extname(file.originalname) || '.mp4'}`),
});
const uploadMw = multer({ storage });

const router = express.Router();
router.get('/', list);
router.get('/:id', getById);
router.post('/upload', authMiddleware, uploadMw.single('video'), upload);
router.delete('/:id', authMiddleware, remove);

module.exports = router;
