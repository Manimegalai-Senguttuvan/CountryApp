import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">🌍EXPLORE</div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/countries">Countries</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}