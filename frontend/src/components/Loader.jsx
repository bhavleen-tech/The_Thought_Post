export default function Loader() {
  return (
    <div className="center" style={{ padding: "50px 0" }}>
      <div className="spinner"></div>
      <style>
        {`
        .spinner {
          width: 40px;
          height: 40px;
          border: 4px solid var(--border);
          border-top-color: var(--brand);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        `}
      </style>
    </div>
  );
}
