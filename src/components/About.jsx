import "./About.css";

function About() {
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                <div className="about-image">
                    <img
                        src="/about.jpg"
                        alt="Hari Om Dosa Restaurant"
                    />
                </div>

                <div className="about-content">
                    <h5>ABOUT US</h5>

                    <h2>Welcome to Hari Om Dosa</h2>

                    <p>
                        Hari Om Dosa is dedicated to serving fresh and authentic
                        South Indian dishes prepared with premium ingredients.
                        From crispy dosas to soft idlis and refreshing beverages,
                        every dish is made with care and traditional flavors.
                    </p>

                    <p>
                        Our mission is to provide delicious food, excellent
                        service, and a memorable dining experience for every
                        customer.
                    </p>

                     
                </div>

            </div>
        </section>
    );
}

export default About;