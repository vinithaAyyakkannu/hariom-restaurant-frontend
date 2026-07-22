import {
    FaFacebookF,
    FaInstagram,
    FaWhatsapp,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaEnvelope,
    FaClock
} from "react-icons/fa";

import "./Footer.css";

function Footer() {

    return (

        <footer id="contact" className="footer">

            <div className="footer-container">

                <div className="footer-box">

                    <h2>🍽 HariOm Dosa</h2>

                    <p>

                        Authentic South Indian Restaurant serving
                        delicious Dosa, Idli, Uttapam.

                    </p>

                </div>

                <div className="footer-box">

                    <h3>Quick Links</h3>

                    <a href="/">Home</a>

                    <a href="#menu">Menu</a>

                    <a href="#about">About</a>

                    <a href="/feedback">Reviews</a>

                </div>

                <div className="footer-box">

                    <h3>Contact</h3>

                    <p>

                        <FaPhoneAlt />

                        +91 9898296141

                    </p>


                    <p>

                        <FaMapMarkerAlt />

                       rajkot, Gujarat

                    </p>

                    <p>

                        <FaClock />

                        6 PM - 11 PM

                    </p>

                </div>

                <div className="footer-box">

                    <h3>Follow Us</h3>

                    <div className="social-icons">

                        <a href="#">

                            <FaFacebookF />

                        </a>

                        <a href="#">

                            <FaInstagram />

                        </a>

                        <a href="#">

                            <FaWhatsapp />

                        </a>

                    </div>

                </div>

            </div>

            <hr />

            <div className="copyright">

                © 2026 HariOm Dosa. All Rights Reserved.

            </div>

        </footer>

    );

}

export default Footer;