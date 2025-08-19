import Post from "../models/postModel.js";


export const createPost = async (req, res) => {
  try {
    const post = new Post({
      title: req.body.title,
      content: req.body.content,
      author: req.user._id,
    });
    const createdPost = await post.save();
    res.status(201).json(createdPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getPosts = async (req, res) => {
  try {
    const keyword = req.query.q
      ? { title: { $regex: req.query.q, $options: "i" } }
      : {};
    const posts = await Post.find(keyword).populate("author", "name email");
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "name email")
      .populate("comments.author", "name email");
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ message: "Post not found" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



export const addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const newComment = {
      author: req.user._id,
      content: req.body.content,
    };

    post.comments.unshift(newComment);
    await post.save();

    res.status(201).json(post.comments[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
