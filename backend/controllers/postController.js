const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const Post = require('../models/Post');
const User = require('../models/User');
const { getImageUrl } = require('../config/s3');

// ─── GET /api/posts ───────────────────────────────────────────────────────────
const getAllPosts = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 9, 50);
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const whereClause = search
      ? {
          [Op.or]: [
            { title: { [Op.like]: `%${search}%` } },
            { content: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { count, rows: posts } = await Post.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset,
    });

    return res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error('getAllPosts error:', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── GET /api/posts/:id ───────────────────────────────────────────────────────
const getPostById = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    return res.status(200).json({ success: true, data: post });
  } catch (error) {
    console.error('getPostById error:', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── POST /api/posts ──────────────────────────────────────────────────────────
const createPost = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { title, content } = req.body;

    let image_url = null;
    if (req.file) {
      image_url = getImageUrl(req, req.file);
    }

    const post = await Post.create({
      title,
      content,
      image_url,
      user_id: req.user.id,
    });

    // Re-fetch with author info
    const fullPost = await Post.findByPk(post.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'name', 'email'] }],
    });

    return res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: fullPost,
    });
  } catch (error) {
    console.error('createPost error:', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── PUT /api/posts/:id ───────────────────────────────────────────────────────
const updatePost = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const post = await Post.findByPk(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    // Owner check
    if (post.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to edit this post.',
      });
    }

    const { title, content } = req.body;

    let image_url = post.image_url; // keep existing image by default
    if (req.file) {
      image_url = getImageUrl(req, req.file);
    }
    // Allow explicit image removal
    if (req.body.remove_image === 'true') {
      image_url = null;
    }

    await post.update({ title, content, image_url });

    const updatedPost = await Post.findByPk(post.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'name', 'email'] }],
    });

    return res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: updatedPost,
    });
  } catch (error) {
    console.error('updatePost error:', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── DELETE /api/posts/:id ────────────────────────────────────────────────────
const deletePost = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    // Owner check
    if (post.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this post.',
      });
    }

    await post.destroy();

    return res.status(200).json({
      success: true,
      message: 'Post deleted successfully.',
    });
  } catch (error) {
    console.error('deletePost error:', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
