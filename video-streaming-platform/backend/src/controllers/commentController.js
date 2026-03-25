const Comment = require('../models/Comment');
const User = require('../models/User');

async function getByVideoId(req, res) {
  try {
    const comments = await Comment.findAll({
      where: { videoId: req.params.videoId },
      include: [{ model: User, as: 'User', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json({ comments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function create(req, res) {
  try {
    const { videoId, text } = req.body;
    if (!videoId || !text?.trim()) {
      return res.status(400).json({ message: 'Видео и текст обязательны' });
    }
    const comment = await Comment.create({
      videoId,
      text: text.trim(),
      userId: req.user.id,
    });
    await comment.reload({
      include: [{ model: User, as: 'User', attributes: ['id', 'name'] }],
    });
    res.status(201).json({ comment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function remove(req, res) {
  try {
    const comment = await Comment.findByPk(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Комментарий не найден' });
    if (comment.userId !== req.user.id) {
      return res.status(403).json({ message: 'Нет прав на удаление' });
    }
    await comment.destroy();
    res.json({ message: 'Комментарий удалён' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { getByVideoId, create, remove };
