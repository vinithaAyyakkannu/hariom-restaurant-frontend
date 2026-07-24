import React, { forwardRef, useEffect, useState } from "react";
import { getRestaurantSettings } from "../services/restaurantSettingsService";
import "./Invoice.css";

const Invoice = forwardRef(({ bill }, ref) => {
     const [settings, setSettings] = useState({});

useEffect(() => {

    loadSettings();

}, []);

const loadSettings = async () => {

    try {

        const response = await getRestaurantSettings();

        setSettings(response.data);

    } catch (error) {

        console.log(error);

    }

};
    if (!bill) return null;

    return (
        <div className="invoice" ref={ref}>

            <div className="invoice-header">

                <h2>🍽 {settings.hotelName}</h2>

                <p>{settings.address}</p>

                <p>Phone : {settings.phone}</p>

                <p>{settings.email}</p>

            </div>

            <hr />

            <div className="invoice-details">

                <p><strong>Bill No :</strong> {bill.id}</p>

                <p><strong>Order No :</strong> {bill.orderId}</p>

                <p><strong>Date :</strong> {new Date().toLocaleString()}</p>

                <p><strong>Customer :</strong> {bill.customerName}</p>

                <p><strong>Table :</strong> {bill.tableNumber}</p>

            </div>

            <hr />

            <table className="invoice-table">

                <thead>

                    <tr>

                        <th>Item</th>

                        <th>Qty</th>

                        <th>Amount</th>

                    </tr>

                </thead>

                <tbody>

                    {bill.items && bill.items.length > 0 ? (

                        bill.items.map((item, index) => (

                            <tr key={index}>

                                <td>{item.name}</td>

                                <td>{item.quantity}</td>

                                <td>₹ {item.price * item.quantity}</td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td colSpan="3">

                                No Item Details

                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

            <hr />

            <div className="total-section">

                <h3>Total Amount</h3>

                <h3>₹ {bill.totalAmount}</h3>

            </div>

            <hr />

            <p>

                <strong>Payment :</strong> {bill.paymentMethod}

            </p>

            <p>

                <strong>Status :</strong>

                {bill.paid ? " Paid ✅" : " Unpaid ❌"}

            </p>

            <hr />

            <div className="invoice-footer">

               <img
    className="qr-image"
    src={
        settings?.paymentQr
            ? "https://hariom-restaurant-backend-3.onrender.com/uploads/" + settings.paymentQr
            : "/images/payment.png"
    }
    alt="Payment QR"
/>

                <p>Scan & Pay</p>

                <h3>🙏 THANK YOU</h3>

                 <p>{settings.thankYouMessage}</p>

            </div>

        </div>
    );

});

export default Invoice;