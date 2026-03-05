const path = require('path');
const fs = require('fs');
const multer = require('multer');
const config = require('../config');

const videoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.resolve(process.cwd(), config.upload.videoPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const questionId = req.params.questionId || 'q';
    const ext = (path.extname(file.originalname) || '.mp4').toLowerCase();
    const name = `response_${questionId}_${Date.now()}${ext}`;
    cb(null, name);
  },
});

const uploadVideo = multer({
  storage: videoStorage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.mp4', '.webm', '.mov', '.avi'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(new Error('Only video formats allowed (mp4, webm, mov, avi).'));
  },
});

module.exports = { uploadVideo };
