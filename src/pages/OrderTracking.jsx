import { useState } from "react";
import axios from "axios";
import "./OrderTracking.css";

function OrderTracking() {

    const [orderId, setOrderId] = useState("");

    const [order, setOrder] = useState(null);

    const trackOrder = async () => {

        if (orderId === "") {

            alert("Enter Order ID");

            return;

        }

        try {

            const response = await axios.get(
                `https://hariom-restaurant-backend-3.onrender.com/api/orders/${orderId}`
            );

            setOrder(response.data);

        } catch (error) {

            alert("Order Not Found");

            setOrder(null);

        }

    };

    const getProgress = () => {

        if (!order) return 0;

        switch (order.status) {

            case "PENDING":
                return 20;

            case "ACCEPTED":
                return 40;

            case "PREPARING":
                return 60;

            case "READY":
                return 80;

            case "DELIVERED":
                return 100;

            default:
                return 0;
        }

    };

    return (

        <div className="tracking-page">

            <h1>Track Your Order</h1>

            <div className="tracking-search">

                <input
                    type="number"
                    placeholder="Enter Order ID"
                    value={orderId}
                    onChange={(e)=>setOrderId(e.target.value)}
                />

                <button onClick={trackOrder}>
                    Track
                </button>

            </div>

            {

                order &&

                <div className="tracking-card">

                    <h2>Order # {order.id}</h2>

                    <p><b>Customer :</b> {order.customerName}</p>

                    <p><b>Table :</b> {order.tableNumber}</p>

                    <p><b>Total :</b> ₹ {order.totalAmount}</p>

                    <p><b>Status :</b> {order.status}</p>

                    <div className="progress">

                        <div
                            className="progress-bar"
                            style={{
                                width: `${getProgress()}%`
                            }}
                        ></div>

                    </div>

                    <div className="steps">

                        <span>Pending</span>

                        <span>Accepted</span>

                        <span>Preparing</span>

                        <span>Ready</span>

                        <span>Delivered</span>

                    </div>

                </div>

            }

        </div>

    );

}

export default OrderTracking;