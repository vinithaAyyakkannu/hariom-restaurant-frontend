import { Link, NavLink } from "react-router-dom";
import {
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const { cartItems } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
  document.body.style.overflow = menuOpen ? "hidden" : "auto";

  return () => {
    document.body.style.overflow = "auto";
  };
}, [menuOpen]);
useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth > 992) {
      setMenuOpen(false);
    }
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);

  // Close mobile menu
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={sticky ? "navbar sticky" : "navbar"}>
      {/* Logo */}
      <div className="logo">
        <Link to="/" onClick={closeMenu}>
          <div className="logo-text">
            <h2>HariOm Dosa</h2>
            <p>Authentic South Indian Taste</p>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <a href="/#menu" onClick={closeMenu}>
            Menu
          </a>
        </li>

        <li>
          <a href="/#about" onClick={closeMenu}>
            About
          </a>
        </li>

        <li>
          <a href="/#contact" onClick={closeMenu}>
            📞 Contact
          </a>
        </li>

        <li>
          <NavLink to="/feedback" onClick={closeMenu}>
            ⭐ Reviews
          </NavLink>
        </li>

        <li>
          <NavLink to="/track-order" onClick={closeMenu}>
            📦 Track Order
          </NavLink>
        </li>

        <li>
          <NavLink to="/waiter-login" onClick={closeMenu}>
            👨‍🍳 Waiter Login
          </NavLink>
        </li>

        {/* Mobile Admin Button */}
        <li className="mobile-admin">
          <NavLink to="/login" onClick={closeMenu}>
            🔐 Admin Login
          </NavLink>
        </li>
      </ul>

      {/* Right Side */}
      <div className="nav-right">
        {/* Desktop Admin */}
        <Link className="admin-btn" to="/login">
          <FaUserCircle />
          Admin
        </Link>

        {/* Cart */}
        <Link className="cart-btn" to="/cart">
          <FaShoppingCart />

          {cartItems.length > 0 && (
            <span>{cartItems.length}</span>
          )}
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="mobile-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;