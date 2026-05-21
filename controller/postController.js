import Post from '../models/Post.js';
import User from '../models/User.js';
import fs from 'fs';
import path from 'path';

export const createPost = async (req, res) => {
    try {
        const { caption, location } = req.body;
        const userId = req.user.id;

        if (!caption) {
            return res.status(400).json({
                success: false,
                message: "Caption is required!"
            });
        }

        // Handle media files
        const media = [];
        if (req.files && req.files.length > 0) {
            req.files.forEach(file => {
                media.push({
                    mediaUrl: `/uploads/${file.filename}`
                });
            });
        }

        const postData = await Post.create({
            userId,
            caption,
            location: location || "",
            media
        });

        // Populate userId with user details
        const populatedPost = await Post.findById(postData._id).populate('userId', 'name email');

        res.status(201).json({
            success: true,
            message: "Post created successfully!",
            data: populatedPost
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        });
    }
};

export const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('userId', 'name email phone')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Posts fetched successfully!",
            data: posts
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        });
    }
};

export const getPostById = async (req, res) => {
    try {
        const { postId } = req.params;
        const post = await Post.findById(postId).populate('userId', 'name email phone');

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found!"
            });
        }

        res.status(200).json({
            success: true,
            message: "Post fetched successfully!",
            data: post
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        });
    }
};

export const deletePost = async (req, res) => {
    try {
        const { postId } = req.params;
        const userId = req.user.id;

        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found!"
            });
        }

        if (post.userId.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to delete this post!"
            });
        }

        // Delete associated media files
        post.media.forEach(media => {
            const filePath = path.join(process.cwd(), media.mediaUrl);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        });

        await Post.findByIdAndDelete(postId);

        res.status(200).json({
            success: true,
            message: "Post deleted successfully!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        });
    }
};
