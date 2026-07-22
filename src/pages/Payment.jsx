import { useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {

    const navigate = useNavigate();

    const payCash = () => {

        alert("Cash Payment Selected");

        navigate("/order-tracking");

    };

    const payOnline = () => {

        alert("Redirecting to Razorpay...");

        // Razorpay integration will be added here

    };

    return (

        <div className="payment-page">

            <h1>Select Payment Method</h1>

            <div className="payment-card">

                <button
                    className="cash-btn"
                    onClick={payCash}
                >
                    💵 Cash Payment
                </button>

                <button
                    className="online-btn"
                    onClick={payOnline}
                >
                    💳 Online Payment
                </button>

            </div>

        </div>

    );

}

export default Payment;