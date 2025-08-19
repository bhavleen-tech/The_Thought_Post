import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Navbar.css";


export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <div className="brand-logo">TTP</div>
          <span>The Thought Post</span>
        </Link>
        <div className="nav-actions">
          <Link to="/" className="nav-link">Home</Link>
          {user && <Link to="/create" className="nav-link">Create</Link>}
          {user ? (
            <>
              <span className="badge">{user.name}</span>
              <button className="btn secondary" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn secondary">Login</Link>
              <Link to="/register" className="btn">Sign Up</Link>
              <Link to="/profile" className="nav-link">Profile</Link>

            </>
          )}
        </div>
      </div>
    </nav>
  );
}
