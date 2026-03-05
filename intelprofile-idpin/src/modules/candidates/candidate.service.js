const path = require('path');
const fs = require('fs');
const QRCode = require('qrcode');
const config = require('../../config');
const { Candidate } = require('../../database/models');
const { generateUUID } = require('../../utils/uuid');
const { Op } = require('sequelize');

/**
 * Generate next candidate number: IDP-000001-2026
 */
async function getNextCandidateNumber() {
  const year = new Date().getFullYear();
  const prefix = `IDP-%`;
  const suffix = `-${year}`;
  const pattern = prefix + suffix;

  const last = await Candidate.findOne({
    where: {
      candidate_number: {
        [Op.like]: `IDP-%\-${year}`,
      },
    },
    order: [['candidate_number', 'DESC']],
    attributes: ['candidate_number'],
  });

  let nextSeq = 1;
  if (last && last.candidate_number) {
    const match = last.candidate_number.match(/IDP-(\d+)-/);
    if (match) nextSeq = parseInt(match[1], 10) + 1;
  }
  const seq = String(nextSeq).padStart(6, '0');
  return `IDP-${seq}-${year}`;
}

/**
 * Generate QR code image and save to uploads/qr; return relative file path
 */
async function generateQRCodeImage(candidateId, candidateNumber) {
  const uploadDir = path.resolve(process.cwd(), config.upload.qrPath);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  const filename = `qr_${candidateId}.png`;
  const filePath = path.join(uploadDir, filename);
  await QRCode.toFile(filePath, candidateNumber, { type: 'png', margin: 2 });
  return path.join(config.upload.qrPath, filename).replace(/\\/g, '/');
}

module.exports = { getNextCandidateNumber, generateQRCodeImage };
