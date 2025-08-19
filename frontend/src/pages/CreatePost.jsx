import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { PostsAPI } from "../services/api.js";

export default function CreatePost() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) {
      setError("Title and content are required.");
      return;
    }
    try {
      await PostsAPI.create(form, user.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1 className="page-title">Create Post</h1>
      <form onSubmit={handleSubmit} className="grid">
        <input
          className="input"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
        />
        <textarea
          className="textarea"
          name="content"
          placeholder="Write your post..."
          value={form.content}
          onChange={handleChange}
        />
        {error && <p style={{ color: "var(--danger)" }}>{error}</p>}
        <button className="btn">Publish</button>
      </form>
    </div>
  );
}
