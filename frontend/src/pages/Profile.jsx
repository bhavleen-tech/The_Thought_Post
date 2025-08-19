import { useAuth } from "../context/AuthContext.jsx";
import { useState, useEffect } from "react";
import PostCard from "../components/PostCard.jsx";

export default function Profile() {
  const { user } = useAuth();
  const [created, setCreated] = useState([]);
  const [liked, setLiked] = useState([]);
  const [saved, setSaved] = useState([]);
  const [following, setFollowing] = useState([]);
  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    setCreated([
      { id: 1, title: "My First Blog", excerpt: "Hello world...", author: user.name, createdAt: new Date() }
    ]);
    setLiked([
      { id: 2, title: "Why MERN Rocks", excerpt: "Because it's awesome...", author: "Jane", createdAt: new Date() }
    ]);
    setSaved([
      { id: 3, title: "10 Tips for Blogging", excerpt: "Consistency is key...", author: "Mark", createdAt: new Date() }
    ]);
    setFollowing(["Jane Doe", "Mark Smith"]);
    setFollowers(["John Doe", "Lisa Ray"]);
  }, [user]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{user?.name}'s Profile</h1>
      </div>

      <div className="card" style={{ padding: "20px", marginBottom: "20px" }}>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Following:</strong> {following.length}</p>
        <p><strong>Followers:</strong> {followers.length}</p>
      </div>

      <section>
        <h2>Created Blogs</h2>
        <div className="grid" style={{ marginTop: "10px" }}>
          {created.map(post => <PostCard key={post.id} post={post} />)}
        </div>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>Liked Blogs</h2>
        <div className="grid" style={{ marginTop: "10px" }}>
          {liked.map(post => <PostCard key={post.id} post={post} />)}
        </div>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>Saved Blogs</h2>
        <div className="grid" style={{ marginTop: "10px" }}>
          {saved.map(post => <PostCard key={post.id} post={post} />)}
        </div>
      </section>
    </div>
  );
}
