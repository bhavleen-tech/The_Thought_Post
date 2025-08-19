import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="card" style={{ padding: "16px" }}>
      <h2 style={{ margin: "0 0 8px" }}>
        <Link to={`/post/${post.id}`} style={{ color: "var(--brand)" }}>
          {post.title}
        </Link>
      </h2>
      <p style={{ color: "var(--muted)", fontSize: "14px" }}>
        {post.excerpt}
      </p>
      <div style={{
        display: "flex", justifyContent: "space-between",
        marginTop: "12px", fontSize: "12px", color: "var(--muted)"
      }}>
        <span>By {post.author}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
