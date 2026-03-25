/**
 * Video processing worker with ffmpeg.
 * Extracts duration and generates thumbnail.
 */
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
const QUEUE_DIR = process.env.QUEUE_DIR || path.join(__dirname, '..', 'queue');

function getDuration(filepath) {
  return new Promise((resolve, reject) => {
    const ffmpeg = spawn('ffprobe', [
      '-v', 'error', '-show_entries', 'format=duration',
      '-of', 'default=noprint_wrappers=1:nokey=1', filepath,
    ]);
    let out = '';
    let err = '';
    ffmpeg.stdout.on('data', (d) => { out += d; });
    ffmpeg.stderr.on('data', (d) => { err += d; });
    ffmpeg.on('close', (code) => {
      if (code === 0) {
        const sec = parseFloat(out.trim());
        resolve(isNaN(sec) ? 0 : Math.round(sec));
      } else {
        reject(new Error(err || 'ffprobe failed'));
      }
    });
  });
}

function createThumbnail(filepath, outPath) {
  return new Promise((resolve, reject) => {
    const ffmpeg = spawn('ffmpeg', [
      '-i', filepath, '-ss', '00:00:01', '-vframes', '1',
      '-f', 'image2', '-y', outPath,
    ]);
    let err = '';
    ffmpeg.stderr.on('data', (d) => { err += d; });
    ffmpeg.on('close', (code) => {
      if (code === 0) resolve(outPath);
      else reject(new Error(err || 'ffmpeg thumbnail failed'));
    });
  });
}

async function processVideo(filepath, videoId) {
  const uploadRoot = path.join(__dirname, '..', 'backend', UPLOAD_DIR);
  const fullPath = path.isAbsolute(filepath)
    ? filepath
    : path.join(uploadRoot, filepath);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`File not found: ${fullPath}`);
  }

  let duration = 0;
  let thumbnailPath = null;

  try {
    duration = await getDuration(fullPath);
  } catch (e) {
    console.warn('Duration extract failed:', e.message);
  }

  const ext = path.extname(fullPath);
  const base = path.basename(fullPath, ext);
  const thumbPath = path.join(path.dirname(fullPath), `${base}_thumb.jpg`);

  try {
    await createThumbnail(fullPath, thumbPath);
    thumbnailPath = path.basename(thumbPath);
  } catch (e) {
    console.warn('Thumbnail failed:', e.message);
  }

  return { duration, thumbnailPath, videoId };
}

module.exports = { processVideo, getDuration, createThumbnail };
