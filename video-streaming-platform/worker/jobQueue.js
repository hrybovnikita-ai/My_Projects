/**
 * File-based job queue for backend to add video processing jobs.
 * Worker polls queue/pending/ for .json files.
 */
const fs = require('fs');
const path = require('path');

const QUEUE_ROOT = path.join(__dirname, '..', 'queue', 'pending');

function ensureDir() {
  if (!fs.existsSync(QUEUE_ROOT)) {
    fs.mkdirSync(QUEUE_ROOT, { recursive: true });
  }
}

function addJob({ videoId, filepath }) {
  ensureDir();
  const filename = `${videoId}-${Date.now()}.json`;
  const filepath_full = path.join(QUEUE_ROOT, filename);
  fs.writeFileSync(filepath_full, JSON.stringify({ videoId, filepath }), 'utf8');
  return filename;
}

module.exports = { addJob };
