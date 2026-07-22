import {
    FaLeaf,
    FaClock,
    FaMotorcycle,
    FaSmile
} from "react-icons/fa";

import "./WhyChoose.css";

function WhyChoose() {

    return (

        <section className="why">

            <div className="title">

                <h5>WHY CHOOSE US</h5>

                <h2>Why Customers Love HariOm Dosa</h2>

            </div>

            <div className="why-grid">

                <div className="why-card">

                    <FaLeaf />

                    <h3>Fresh Ingredients</h3>

                    <p>

                        Every dish is prepared using
                        fresh vegetables and quality ingredients.

                    </p>

                </div>

                <div className="why-card">

                    <FaClock />

                    <h3>Fast Service</h3>

                    <p>

                        Quick preparation and
                        instant table delivery.

                    </p>

                </div>

                <div className="why-card">

                    <FaMotorcycle />

                    <h3>Quick Ordering</h3>

                    <p>

                        Scan QR code and order
                        directly from your table.

                    </p>

                </div>

                <div className="why-card">

                    <FaSmile />

                    <h3>Happy Customers</h3>

                    <p>

                        Thousands of customers
                        trust HariOm Dosa every day.

                    </p>

                </div>

            </div>

        </section>

    );

}

export default WhyChoose;