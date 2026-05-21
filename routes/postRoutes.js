import express from 'express';
import { createPost, getAllPosts, getPostById, deletePost } from '../controller/postController.js';
import authUser from '../middleware/authUser.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Create post route - requires authentication and file upload
router.post('/create', authUser, upload.array('media', 10), createPost);

// Get all posts
router.get('/all', getAllPosts);

// Get post by ID
router.get('/:postId', getPostById);

// Delete post - requires authentication
router.delete('/:postId', authUser, deletePost);

export default router;
