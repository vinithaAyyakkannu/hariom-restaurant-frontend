import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getOrders } from "../services/orderService";
import "./OrderHistory.css";

function OrderHistory() {

    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            const response = await getOrders();

            setOrders(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredOrders = orders.filter(order =>

        order.customerName.toLowerCase().includes(search.toLowerCase()) ||

        order.tableNumber.toString().includes(search) ||

        order.status.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="order-history">

                    <h2>Order History</h2>

                    <input
                        type="text"
                        placeholder="Search Customer / Table / Status"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                    <table>

                        <thead>

                            <tr>
                                <th>Date</th>

                                <th>Order ID</th>

                                <th>Customer</th>

                                <th>Table</th>

                                <th>Total</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredOrders.length > 0 ?

                                    filteredOrders.map(order => (

                                        <tr key={order.id}>
                                            <td> {new Date(order.orderTime).toLocaleString()}</td>
                                            <td>{order.id}</td>

                                            <td>{order.customerName}</td>

                                            <td>{order.tableNumber}</td>

                                            <td>₹ {order.totalAmount}</td>

                                            <td>{order.status}</td>

                                        </tr>

                                    ))

                                    :

                                    <tr>

                                        <td colSpan="5">

                                            No Orders Found

                                        </td>

                                    </tr>

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default OrderHistory;