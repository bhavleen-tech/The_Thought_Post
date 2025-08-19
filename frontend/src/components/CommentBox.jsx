import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function CommentBox({ onSubmit }) {
  const { user } = useAuth();
  const [content, setContent] = useState("");

  const handlePost = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content);
    setContent("");
  };

  if (!user) {
    return <p className="muted">Login to comment.</p>;
  }

  return (
    <form onSubmit={handlePost} style={{ marginTop: "16px" }}>
      <textarea
        className="textarea"
        placeholder="Write a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button className="btn" style={{ marginTop: "8px" }}>Post Comment</button>
    </form>
  );
}
