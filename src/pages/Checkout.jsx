import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios";
import "./Checkout.css";

function Checkout() {

    const navigate = useNavigate();

    const { cart, totalAmount, clearCart } = useCart();

    const [customerName, setCustomerName] = useState("");

    const [tableNumber, setTableNumber] = useState("");

    const placeOrder = async () => {

        if (customerName === "") {

            alert("Please enter Customer Name");

            return;

        }

        if (tableNumber === "") {

            alert("Please enter Table Number");

            return;

        }

        if (cart.length === 0) {

            alert("Cart is Empty");

            return;

        }

        const order = {

    customerName,

    tableNumber: Number(tableNumber),

    items: cart.map(item => ({

        menuId: item.id,

        quantity: item.quantity,

        type: item.type

    }))

};

        try {

            await axios.post(
                "https://hariom-restaurant-backend-3.onrender.com/api/orders",
                order
            );

            alert("Order Placed Successfully");

            clearCart();

            navigate("/");

        } catch (error) {

            console.log(error);

            alert("Failed to Place Order");

        }

    };

    return (

        <div className="checkout-page">

            <h1>Checkout</h1>

            <div className="checkout-form">

                <label>Customer Name</label>

                <input
                    type="text"
                    placeholder="Enter Customer Name"
                    value={customerName}
                    onChange={(e) =>
                        setCustomerName(e.target.value)
                    }
                />

                <label>Table Number</label>

                <input
                    type="number"
                    placeholder="Enter Table Number"
                    value={tableNumber}
                    onChange={(e) =>
                        setTableNumber(e.target.value)
                    }
                />

                <h2>Total Amount : ₹ {totalAmount}</h2>

                <button
                    onClick={placeOrder}
                >
                    Place Order
                </button>

            </div>

        </div>

    );

}

export default Checkout;