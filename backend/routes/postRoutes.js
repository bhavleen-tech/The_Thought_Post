import express from "express";
import {
  createPost,
  getPosts,
  getPostById,
  addComment,
} from "../controllers/postController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(getPosts)
  .post(protect, createPost);

router.route("/:id")
  .get(getPostById);

router.post("/:id/comments", protect, addComment);

export default router;
