import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PostsAPI from "../api";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await PostsAPI.getOne(id); // 👈 get single post by id
        setPost(data);
      } catch (err) {
        setError("Failed to load post");
        console.error(err);
      }
    };
    fetchPost();
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!post) return <p className="text-gray-400">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-3 text-blue-400">{post.title}</h1>
      <p className="text-gray-400 mb-4">
        By: {post.author?.name || "Unknown"}
      </p>
      <div className="text-gray-200 leading-relaxed whitespace-pre-line bg-gray-800 p-5 rounded-lg shadow">
        {post.content}
      </div>
    </div>
  );
}
