import './Navbar.css';

export default function Navbar({ onOpenModal }) {
  return (
    <nav className="navbar-custom">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="nav-logo">
          <span className="logo-icon">🌍</span>
          <span className="logo-text">
            <span className="logo-dream">Dream</span>Journey
          </span>
        </div>

        {/* Links */}
        <ul className="nav-links">
          <li><a href="#destinations">Destinations</a></li>
          <li><a href="#tours">Tours</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Actions */}
        <div className="nav-actions">
          <button className="btn-call">📞 Call Us</button>
          <button className="btn-book" onClick={onOpenModal}>+ Add Destination</button>
        </div>
      </div>
    </nav>
  );
}
