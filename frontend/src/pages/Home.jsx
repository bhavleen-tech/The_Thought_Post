import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PostsAPI from "../api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await PostsAPI.getAll();
        setPosts(data);
      } catch (err) {
        setError("Failed to fetch posts");
        console.error(err);
      }
    };
    fetchPosts();
  }, []);

  if (error) return <p className="text-red-500">{error}</p>;

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">All Posts</h1>

        {/* 🔍 Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64 p-2 pr-10 border border-gray-500 rounded-lg bg-gray-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
          <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="text-gray-400">No posts found</p>
      ) : (
        filteredPosts.map((post) => (
          <div
            key={post._id}
            className="mb-6 p-5 border border-gray-700 rounded-lg bg-gray-800 shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">
              <Link
                to={`/posts/${post._id}`}
                className="text-blue-400 hover:underline"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-gray-400 mb-2">
              By: {post.author?.name || "Unknown"}
            </p>
            <p className="text-gray-200 leading-relaxed">
              {post.content.length > 120
                ? post.content.substring(0, 120) + "..."
                : post.content}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
