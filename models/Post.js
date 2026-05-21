import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    caption: {
        type: String,
        required: true
    },
    location: {
        type: String,
        default: ""
    },
    media: [{
        mediaUrl: {
            type: String,
            required: true
        }
    }],
    likesCount: {
        type: Number,
        default: 0
    },
    commentsCount: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

const Post = mongoose.model('post', postSchema);
export default Post;
