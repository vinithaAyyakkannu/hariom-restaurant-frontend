import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
    getPayments,
    addPayment,
    deletePayment
} from "../services/paymentService";

import "./PaymentManagement.css";

function PaymentManagement() {

    const [payments, setPayments] = useState([]);

    const [formData, setFormData] = useState({
        billId: "",
        customerName: "",
        amount: "",
        paymentMethod: "Cash",
        status: "Paid"
    });

    useEffect(() => {
        loadPayments();
    }, []);

    const loadPayments = async () => {

        try {

            const response = await getPayments();

            setPayments(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await addPayment(formData);

            alert("Payment Added Successfully");

            setFormData({
                billId: "",
                customerName: "",
                amount: "",
                paymentMethod: "Cash",
                status: "Paid"
            });

            loadPayments();

        } catch (error) {

            console.error(error);

            alert("Unable to add payment");

        }

    };

    const removePayment = async (id) => {

        if (window.confirm("Delete Payment?")) {

            await deletePayment(id);

            loadPayments();

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="payment-page">

                    <h2>Payment Management</h2>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="number"
                            name="billId"
                            placeholder="Bill ID"
                            value={formData.billId}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="customerName"
                            placeholder="Customer Name"
                            value={formData.customerName}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="number"
                            name="amount"
                            placeholder="Amount"
                            value={formData.amount}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="paymentMethod"
                            value={formData.paymentMethod}
                            onChange={handleChange}
                        >
                            <option>Cash</option>
                            <option>UPI</option>
                            <option>Card</option>
                        </select>

                        <button type="submit">

                            Add Payment

                        </button>

                    </form>

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Bill ID</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                payments.map(payment => (

                                    <tr key={payment.id}>

                                        <td>{payment.id}</td>

                                       <td>{payment.billId}</td>

                                        <td>{payment.bill?.order?.customerName}</td>

                                        <td>₹ {payment.amount}</td>

                                        <td>{payment.paymentMethod}</td>

                                       <td>
    {payment.success ? (
        <span className="paid">✅ Paid</span>
    ) : (
        <span className="unpaid">❌ Failed</span>
    )}
</td>

                                        <td>

                                            <button
                                                className="delete-btn"
                                                onClick={() => removePayment(payment.id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default PaymentManagement;