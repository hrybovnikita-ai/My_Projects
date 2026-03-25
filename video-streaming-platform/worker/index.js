/**
 * Video processing worker.
 * Polls file-based queue, processes videos with ffmpeg, updates DB.
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', 'backend', '.env') });
const fs = require('fs');
const path = require('path');
const { Sequelize } = require('sequelize');
const { processVideo } = require('./videoProcessor');
const { add, getNext, markProcessed, markFailed } = require('./queue');

const QUEUE_DIR = path.join(__dirname, '..', 'queue', 'pending');
const DONE_DIR = path.join(__dirname, '..', 'queue', 'done');
const FAILED_DIR = path.join(__dirname, '..', 'queue', 'failed');

const sequelize = new Sequelize(process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/videodb', {
  dialect: 'postgres',
  logging: false,
});

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
const uploadPath = path.join(__dirname, '..', 'backend', UPLOAD_DIR);

[QUEUE_DIR, DONE_DIR, FAILED_DIR].forEach((d) => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

async function updateVideo(videoId, { duration, thumbnailPath }) {
  await sequelize.query(
    `UPDATE videos SET duration = :duration, thumbnail_url = :thumb WHERE id = :id`,
    {
      replacements: {
        duration,
        thumb: thumbnailPath ? `${BASE_URL}/uploads/${thumbnailPath}` : null,
        id: videoId,
      },
    }
  );
}

function pollFileQueue() {
  if (!fs.existsSync(QUEUE_DIR)) return [];
  const files = fs.readdirSync(QUEUE_DIR).filter((f) => f.endsWith('.json'));
  return files.map((f) => {
    const p = path.join(QUEUE_DIR, f);
    try {
      const job = JSON.parse(fs.readFileSync(p, 'utf8'));
      return { file: f, path: p, ...job };
    } catch {
      return null;
    }
  }).filter(Boolean);
}

async function run() {
  const fileJobs = pollFileQueue();
  for (const job of fileJobs) {
    const destDir = path.join(QUEUE_DIR, '..');
    try {
      const result = await processVideo(job.filepath, job.videoId);
      await updateVideo(job.videoId, result);
      fs.renameSync(job.path, path.join(destDir, 'done', job.file));
    } catch (err) {
      console.error('Job failed:', job.videoId, err.message);
      try {
        fs.renameSync(job.path, path.join(destDir, 'failed', job.file));
      } catch {}
    }
  }

  const memJob = getNext();
  if (memJob) {
    try {
      const result = await processVideo(memJob.filepath, memJob.videoId);
      await updateVideo(memJob.videoId, result);
      markProcessed(memJob.id, result);
    } catch (err) {
      console.error('Job failed:', memJob.videoId, err.message);
      markFailed(memJob.id, err);
    }
  }

  setTimeout(run, 3000);
}

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Worker started, polling every 3s');
    run();
  } catch (err) {
    console.error('DB error:', err);
    process.exit(1);
  }
}

main();
