/**
 * Simple in-memory queue for video processing jobs.
 * In production, use Redis (Bull/BullMQ) or RabbitMQ.
 */
const jobs = [];
const listeners = [];

function add(job) {
  jobs.push({ id: Date.now(), ...job, status: 'pending' });
  listeners.forEach((fn) => fn(jobs[jobs.length - 1]));
}

function getNext() {
  return jobs.find((j) => j.status === 'pending');
}

function markProcessed(id, result) {
  const j = jobs.find((x) => x.id === id);
  if (j) {
    j.status = 'done';
    j.result = result;
  }
}

function markFailed(id, err) {
  const j = jobs.find((x) => x.id === id);
  if (j) {
    j.status = 'failed';
    j.error = err?.message;
  }
}

function onJob(fn) {
  listeners.push(fn);
}

module.exports = { add, getNext, markProcessed, markFailed, onJob };
