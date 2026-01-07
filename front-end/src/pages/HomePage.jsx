import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="page">
      <div className="hero">
        <h1>Welcome to Rapid POC</h1>
        <p>Your quick prototyping scaffolding with Express + Prisma + React</p>
        <div className="hero-actions">
          <Link to="/examples" className="btn btn-primary">
            View Examples →
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Express Backend</h3>
          <p>REST API ready with CORS and error handling</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🗃️</div>
          <h3>Prisma + PostgreSQL</h3>
          <p>Type-safe database access with migrations</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⚛️</div>
          <h3>React + Vite</h3>
          <p>Fast HMR and modern development experience</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
