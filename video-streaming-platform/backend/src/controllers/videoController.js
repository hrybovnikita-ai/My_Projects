const Video = require('../models/Video');
const User = require('../models/User');
const { processUpload } = require('../services/uploadService');

async function list(req, res) {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 12;
    const offset = (page - 1) * limit;
    const { count, rows: videos } = await Video.findAndCountAll({
      include: [{ model: User, as: 'User', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']],
      limit,
      offset,
    });
    res.json({ videos, total: count, page });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getById(req, res) {
  try {
    const video = await Video.findByPk(req.params.id, {
      include: [{ model: User, as: 'User', attributes: ['id', 'name'] }],
    });
    if (!video) return res.status(404).json({ message: 'Видео не найдено' });
    res.json({ video });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function upload(req, res) {
  try {
    if (!req.file) return res.status(400).json({ message: 'Файл не загружен' });
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: 'Название обязательно' });
    const result = await processUpload(req.file, {
      title,
      description: description || '',
      userId: req.user.id,
    });
    res.status(201).json({ video: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function remove(req, res) {
  try {
    const video = await Video.findByPk(req.params.id);
    if (!video) return res.status(404).json({ message: 'Видео не найдено' });
    if (video.userId !== req.user.id) {
      return res.status(403).json({ message: 'Нет прав на удаление' });
    }
    await video.destroy();
    res.json({ message: 'Видео удалено' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { list, getById, upload, remove };
