export default function Footer() {
  return (
    <footer style={{
      padding: "20px 0",
      borderTop: "1px solid var(--border)",
      textAlign: "center",
      color: "var(--muted)",
      fontSize: "14px"
    }}>
      © {new Date().getFullYear()} The Thought Post. All rights reserved.
    </footer>
  );
}
