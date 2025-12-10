import type { Request, Response } from 'express';
import { DB } from '../db/index.js';

export const getPosts = (req: Request, res: Response) => {
  const db = DB.read();
  res.json(db.posts);
};

export const getPostById = (req: Request, res: Response) => {
  const db = DB.read();
  
  if (!req.params.postId) {
    return res.status(400).json({ message: "postId is required" });
  }
  
  const post = db.posts.find((p: any) => p._id === req.params.postId);
  if (!post) {
    res.status(404).json({ message: "Post not found" });
    return;
  }
  res.json(post);
};

export const createPost = (req: Request, res: Response) => {
  const { authorId, authorName, content } = req.body;
  
  // Validation
  if (!authorId || !authorName || !content) {
    return res.status(400).json({ message: "authorId, authorName, and content are required" });
  }
  
  if (content.trim().length === 0) {
    return res.status(400).json({ message: "content cannot be empty" });
  }
  
  if (content.length > 5000) {
    return res.status(400).json({ message: "content cannot exceed 5000 characters" });
  }
  
  const db = DB.read();
  const newPost = {
    _id: `post-${Date.now()}`,
    ...req.body,
    upvotes: [],
    downvotes: [],
    replies: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.posts.unshift(newPost);
  DB.write(db);
  res.status(201).json({ message: "Post created", postId: newPost._id });
};

export const upvotePost = (req: Request, res: Response) => {
  const { userId } = req.body;
  
  if (!userId) {
    return res.status(400).json({ message: "userId is required" });
  }
  
  const db = DB.read();
  const post = db.posts.find((p: any) => p._id === req.params.postId);
  if (post) {
    if (!post.upvotes.includes(userId)) {
      post.upvotes.push(userId);
      // Remove from downvotes if user changes their vote
      post.downvotes = post.downvotes.filter((id: string) => id !== userId);
      DB.write(db);
    }
    res.json({ message: "Upvoted" });
  } else {
    res.status(404).json({ message: "Post not found" });
  }
};

export const downvotePost = (req: Request, res: Response) => {
  const { userId } = req.body;
  
  if (!userId) {
    return res.status(400).json({ message: "userId is required" });
  }
  
  const db = DB.read();
  const post = db.posts.find((p: any) => p._id === req.params.postId);
  if (post) {
    if (!post.downvotes.includes(userId)) {
      post.downvotes.push(userId);
      // Remove from upvotes if user changes their vote
      post.upvotes = post.upvotes.filter((id: string) => id !== userId);
      DB.write(db);
    }
    res.json({ message: "Downvoted" });
  } else {
    res.status(404).json({ message: "Post not found" });
  }
};

export const listReplies = (req: Request, res: Response) => {
  if (!req.params.postId) {
    return res.status(400).json({ message: "postId is required" });
  }
  
  const db = DB.read();
  const post = db.posts.find((p: any) => p._id === req.params.postId);
  if (post) {
    res.json(post.replies || []);
  } else {
    res.status(404).json({ message: "Post not found" });
  }
};

export const addReply = (req: Request, res: Response) => {
  const { authorId, authorName, content } = req.body;
  
  // Validation
  if (!authorId || !authorName || !content) {
    return res.status(400).json({ message: "authorId, authorName, and content are required" });
  }
  
  if (content.trim().length === 0) {
    return res.status(400).json({ message: "content cannot be empty" });
  }
  
  if (content.length > 2000) {
    return res.status(400).json({ message: "content cannot exceed 2000 characters" });
  }
  
  if (!req.params.postId) {
    return res.status(400).json({ message: "postId is required" });
  }
  
  const db = DB.read();
  const post = db.posts.find((p: any) => p._id === req.params.postId);
  if (post) {
    const reply = {
      _id: `reply-${Date.now()}`,
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    if (!post.replies) post.replies = [];
    post.replies.push(reply);
    DB.write(db);
    res.status(201).json({ message: "Reply added", reply });
  } else {
    res.status(404).json({ message: "Post not found" });
  }
};

export const getCloudinarySignature = (req: Request, res: Response) => {
  // In a real app, use CLOUDINARY_API_SECRET from environment
  const timestamp = Math.floor(Date.now() / 1000);
  res.json({ signature: "mock-signature", timestamp });
};
