const path = require('path');
const fs = require('fs');
const Video = require('../models/Video');

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function processUpload(file, { title, description, userId }) {
  ensureDir(UPLOAD_DIR);
  const filename = file.filename || path.basename(file.path);
  const videoUrl = `${BASE_URL}/uploads/${filename}`;
  const video = await Video.create({
    title,
    description,
    videoUrl,
    thumbnailUrl: null,
    duration: 0,
    userId,
  });

  try {
    const { addJob } = require('../../../worker/jobQueue');
    const fullPath = path.resolve(path.join(__dirname, '..', '..', UPLOAD_DIR), filename);
    addJob({ videoId: video.id, filepath: fullPath });
  } catch (e) {
    console.warn('Worker queue unavailable:', e.message);
  }

  return video;
}

module.exports = { processUpload, ensureDir };
