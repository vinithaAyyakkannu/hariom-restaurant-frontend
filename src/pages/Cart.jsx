import { useState } from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {

    const navigate = useNavigate();

    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
        totalAmount
    } = useCart();

    const [customerName, setCustomerName] = useState("");
    const [tableNumber, setTableNumber] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("Cash");

    const continueShopping = () => {

        navigate("/menu");   // Change this route if your menu URL is different

    };

    const placeOrder = async () => {

        if (customerName.trim() === "") {

            alert("Please enter Customer Name");

            return;

        }

        if (tableNumber === "") {

            alert("Please enter Table Number");

            return;

        }

        if (cartItems.length === 0) {

            alert("Cart is Empty");

            return;

        }

        const order = {

    customerName,

    tableNumber: Number(tableNumber),

    paymentMethod,

    items: cartItems.map(item => ({

        menuId: item.id,

        quantity: item.quantity,

        type: item.type

    }))

};

        try {

            const response = await axios.post(

                "https://hariom-restaurant-backend-3.onrender.com/api/orders",

                order

            );

            console.log(response.data);

            alert("Order Placed Successfully");

            clearCart();

            setCustomerName("");

            setTableNumber("");

            navigate("/");

        }

        catch (error) {

            console.log(error);

            alert("Failed to Place Order");

        }

    };

   return (

    <div className="cart-page">

        <h1>Your Cart</h1>

        {

            cartItems.length === 0 ?

                <div className="empty-cart">

                    <h2>Cart is Empty</h2>

                    <button
                        className="continue-btn"
                        onClick={continueShopping}
                    >
                        Continue Shopping
                    </button>

                </div>

                :

                <>

                    {

                        cartItems.map(item => (

                            <div
                                className="cart-card"
                                key={item.id}
                            >

                                <div className="cart-image">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                </div>

                                <div className="cart-info">

                                    <h3>{item.name}</h3>

                                    <p className="price">
                                        ₹ {item.price}
                                    </p>

                                    <p className="subtotal">
                                        Subtotal : ₹ {item.price * item.quantity}
                                    </p>

                                </div>

                                <div className="cart-action">

                                    <div className="qty-control">

                                        <button
                                            onClick={() => decreaseQuantity(item.id)}
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() => increaseQuantity(item.id)}
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        🗑 Remove
                                    </button>

                                </div>

                            </div>

                        ))

                    }

                    <hr />

                    <div className="order-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">

                            <span>Total Items</span>

                            <span>{cartItems.length}</span>

                        </div>

                        <div className="summary-row">

                            <span>Grand Total</span>

                            <span>₹ {totalAmount}</span>

                        </div>

                    </div>

                    <div className="customer-card">

                        <h2>Customer Details</h2>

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

                        <label>Payment Method</label>

                        <select
                            value={paymentMethod}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                        >
                            <option>Cash</option>
                            <option>UPI</option>
                            <option>Card</option>
                        </select>

                    </div>

                    <div className="cart-buttons">

                        <button
                            className="continue-btn"
                            onClick={continueShopping}
                        >
                            Continue Shopping
                        </button>

                        <button
                            className="place-order"
                            onClick={placeOrder}
                        >
                            Place Order
                        </button>

                    </div>

                </>

        }

    </div>

);
}
export default Cart;