import { Link } from "react-router-dom";
import PsychologyIcon from "@mui/icons-material/Psychology";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <PsychologyIcon className="me-2" />
          AI Study Planner
        </Link>

        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/planner">Planner</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/focus">Focus</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/progress">Progress</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/feedback">Feedback</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
