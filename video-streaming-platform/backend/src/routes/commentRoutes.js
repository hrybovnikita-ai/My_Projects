const express = require('express');
const { getByVideoId, create, remove } = require('../controllers/commentController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();
router.get('/video/:videoId', getByVideoId);
router.post('/', authMiddleware, create);
router.delete('/:id', authMiddleware, remove);

module.exports = router;
