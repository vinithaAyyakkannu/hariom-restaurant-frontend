import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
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

    return (

        <nav className={sticky ? "navbar sticky" : "navbar"}>

            <div className="logo">

                <Link to="/">

                    <img
                        src="/logo.png"
                        alt="HariOm Dosa"
                    />

                    <div>

                        <h2>HariOm Dosa</h2>

                        <p>Authentic South Indian Taste</p>

                    </div>

                </Link>

            </div>

            <ul className={menuOpen ? "nav-links active" : "nav-links"}>
                <li>
    <a href="/#menu">Menu</a>
</li>

<li>
    <a href="/#about">About</a>
</li>

<li>
    <a href="/#contact">Contact</a>
</li>

<li>
    <NavLink to="/feedback">Reviews</NavLink>
</li>

                <li>
                    <NavLink to="/track-order">
                        Track Order
                    </NavLink>
                </li>
                 <li>
                    <NavLink to="/waiter-login">waiterlogin</NavLink>
                </li>
            </ul>

            <div className="nav-right">

                <Link
                    className="admin-btn"
                    to="/login"
                >
                    <FaUserCircle />
                    Admin
                </Link>

                <Link
                    className="cart-btn"
                    to="/cart"
                >

                    <FaShoppingCart />

                    {

                        cartItems.length > 0 &&

                        <span>

                            {cartItems.length}

                        </span>

                    }

                </Link>

                <button

                    className="mobile-btn"

                    onClick={() => setMenuOpen(!menuOpen)}

                >

                    {

                        menuOpen ?

                            <FaTimes />

                            :

                            <FaBars />

                    }

                </button>

            </div>

        </nav>

    );

}

export default Navbar;