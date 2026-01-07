import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="page">
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
