const express = require('express');
const { body } = require('express-validator');
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/s3');

const router = express.Router();

const postValidation = [
  body('title').trim().isLength({ min: 3, max: 255 }).withMessage('Title must be 3–255 characters'),
  body('content').trim().isLength({ min: 10 }).withMessage('Content must be at least 10 characters'),
];

// GET /api/posts
router.get('/', getAllPosts);

// GET /api/posts/:id
router.get('/:id', getPostById);

// POST /api/posts (protected + file upload)
router.post('/', protect, upload.single('image'), postValidation, createPost);

// PUT /api/posts/:id (protected + optional file upload)
router.put('/:id', protect, upload.single('image'), postValidation, updatePost);

// DELETE /api/posts/:id (protected)
router.delete('/:id', protect, deletePost);

module.exports = router;
