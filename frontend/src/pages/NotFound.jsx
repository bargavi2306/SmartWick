import { Link } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-card">
        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Oops! The page you are looking for does not exist in SmartWick.
        </p>

        <Link to="/dashboard" className="back-dashboard-btn">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;