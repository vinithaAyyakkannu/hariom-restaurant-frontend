import { FaArrowRight, FaUtensils, FaStar } from "react-icons/fa";
import "./Hero.css";

function Hero() {

    return (

        <section className="hero">

            <div className="hero-overlay"></div>

            <div className="hero-content">

                <span className="tag">

                    <FaStar />

                    Authentic South Indian Restaurant

                </span>

                <h1>

                    Experience the Taste of

                    <br />

                    <span>HariOm Dosa</span>

                </h1>

                <p>

                    Freshly prepared Dosas, Uttapams, Idlis.
                    Every dish is made with love and served hot.

                </p>

                <div className="hero-buttons">

                    <a href="#menu" className="order-btn">

                        Explore Menu

                    </a>

                    <a href="/cart" className="cart-btn2">

                        Order Now

                        <FaArrowRight />

                    </a>

                </div>

                <div className="hero-stats">

                  

                    <div>

                        <h2>100+</h2>

                        <span>Happy Customers</span>

                    </div>

                    <div>

                        <h2>5+</h2>

                        <span>Years Experience</span>

                    </div>

                </div>

            </div>

            <div className="hero-image">

                <img
    src="/images/hero.jpg"
    alt="HariOm Dosa"
    className="hero-image"
/>

            </div>

        </section>

    );

}

export default Hero;