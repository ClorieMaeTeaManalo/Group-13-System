import express from 'express';
import multer from 'multer';
import path from 'path';

// Import payment proof controller
import { uploadPaymentProof } from '../controllers/paymentProofController.js';

const router = express.Router();

// Set the storage location for customer payment proofs
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploadss/');
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

// Allow image files only
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed.'));
    }
  }
});

// Customer payment proof upload route
router.post(
  '/:reservationId/proof',
  upload.single('paymentProof'),
  uploadPaymentProof
);

export default router;