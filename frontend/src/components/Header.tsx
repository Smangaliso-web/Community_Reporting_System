import { Link } from "react-router-dom";
import "../styles/App.css"; 

const Header = () => {
  return (
    <header className="header">
      <h1>Community Report</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/report">Report Issue</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
};

export default Header;
