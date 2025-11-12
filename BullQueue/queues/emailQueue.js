const Queue = require('bull');
const emailQueue = new Queue('email', 'redis://127.0.0.1:6379');

module.exports = emailQueue;
