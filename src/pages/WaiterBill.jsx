import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    getOrder,
    getOrderItems
} from "../services/waiterService";
import "./WaiterBill.css";

function WaiterBill() {

    const { orderId } = useParams();

    const [order, setOrder] = useState(null);
    const [items, setItems] = useState([]);

    useEffect(() => {

        loadBill();

    }, [orderId]);

    const loadBill = async () => {

        try {

            // Get Order Details
            const response = await getOrder(orderId);

            setOrder(response.data);

            // Get Ordered Items
            const itemResponse = await getOrderItems(orderId);

            setItems(itemResponse.data);

        } catch (error) {

            console.log(error);

        }

    };

    const printBill = () => {

        window.print();

    };

    if (!order) {

        return (
            <h2 style={{ textAlign: "center", marginTop: "40px" }}>
                No Bill Found
            </h2>
        );

    }

    return (

        <div className="bill-page">

            <div className="hotel-name">
                Hari Om Dosa
            </div>

            <div className="hotel-address">
                Rajkot
            </div>

            <div className="hotel-phone">
                📞 +91 9898296141
            </div>

            <hr />

            <div className="bill-info">

                <p>
                    <b>Bill No :</b> {order.id}
                </p>

                <p>
                    <b>Date :</b> {new Date().toLocaleDateString()}
                </p>

                <p>
                    <b>Time :</b> {new Date().toLocaleTimeString()}
                </p>

             <p>
    <b>{order.tokenNumber ? "Token :" : "Table :"}</b>{" "}
    {order.tokenNumber || order.tableNumber}
</p>

                <p>
                    <b>Customer :</b> {order.customerName}
                </p>

            </div>

            <hr />

            <table>

                <thead>

                    <tr>

                        <th>Item</th>
                        <th>Qty</th>
                        <th>Rate</th>
                        <th>Amount</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        items.map(item => (

                            <tr key={item.id}>

                               <td>{item.menuName} ({item.type})</td>

                                <td>{item.quantity}</td>

                                <td>₹ {item.price}</td>

                                <td>
                                    ₹ {item.price * item.quantity}
                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

            <hr />

            <div className="total-section">

                <div className="total-row">

                    <span><b>Grand Total</b></span>

                    <span>
                        <b>₹ {order.totalAmount}</b>
                    </span>

                </div>

            </div>

            <hr />

            <div className="thankyou">

                ❤️ Thank You ❤️

                <br />

                Visit Again

            </div>

            <button
                className="print-btn"
                onClick={printBill}
            >

                🖨 Print Bill

            </button>

        </div>

    );

}

export default WaiterBill;