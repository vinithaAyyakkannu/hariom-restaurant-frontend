import { useEffect, useState } from "react";
import axios from "axios";

function OrderStatus() {

    const [orders, setOrders] = useState([]);

    const customerName = localStorage.getItem("customerName");

    useEffect(() => {

        if(customerName){

            axios.get(`https://hariom-restaurant-backend-3.onrender.com/api/orders/customer/${customerName}`)
            .then(res=>{
                setOrders(res.data);
            });

        }

    }, []);

    return (

        <div className="order-status">

            <h2>Your Orders</h2>

            <table>

                <thead>

                    <tr>

                        <th>Order</th>
                        <th>Table</th>
                        <th>Total</th>
                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        orders.map(order=>(

                            <tr key={order.id}>

                                <td>{order.id}</td>

                                <td>{order.tableNumber}</td>

                                <td>₹ {order.totalAmount}</td>

                                <td>{order.status}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default OrderStatus;