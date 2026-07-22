import { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Invoice from "./Invoice";
import {
    getBills,
    deleteBill
} from "../services/billService";

import "./Bill.css";

function BillManagement() {

    const [bills, setBills] = useState([]);
    const [selectedBill, setSelectedBill] = useState(null);

    const invoiceRef = useRef();

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {

        try {

            const response = await getBills();

            setBills(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load bills.");

        }

    };

    const removeBill = async (id) => {

        if (window.confirm("Delete this bill?")) {

            try {

                await deleteBill(id);

                alert("Bill Deleted Successfully");

                loadBills();

            } catch (error) {

                console.error(error);

                alert("Unable to delete bill.");

            }

        }

    };

    const handlePrint = useReactToPrint({
        contentRef: invoiceRef,
        documentTitle: "HariOm_Dosa_Bill",
    });

    const printBill = (bill) => {

        setSelectedBill(bill);

        setTimeout(() => {
            handlePrint();
        }, 100);

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="bill-management">
                  <div className="bill-header">
        <h2>Bill Management</h2>
    </div>

                        <div className="table-responsive">

        <table className="bill-table">

                        <thead>

                            <tr>

                                <th>Bill ID</th>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Table</th>
                                <th>Amount</th>
                                <th>Payment Method</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                bills.length > 0 ? (

                                    bills.map((bill) => (

                                        <tr key={bill.id}>

                                            <td>{bill.id}</td>

                                            <td>{bill.orderId}</td>

                                            <td>{bill.customerName}</td>

                                            <td>{bill.tableNumber}</td>

                                            <td>₹ {bill.totalAmount}</td>

                                            <td>{bill.paymentMethod}</td>

                                            <td>

                                                {
                                                    bill.paid ? (
                                                        <span className="paid">
                                                            ✅ Paid
                                                        </span>
                                                    ) : (
                                                        <span className="unpaid">
                                                            ❌ Unpaid
                                                        </span>
                                                    )
                                                }

                                            </td>

                                            <td>

                                                <button
                                                    className="print-btn"
                                                    onClick={() => printBill(bill)}
                                                >
                                                    Print
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => removeBill(bill.id)}
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td colSpan="8">
                                            No Bills Found
                                        </td>

                                    </tr>

                                )
                            }

                        </tbody>

                    </table>

                </div>

                {/* Hidden Printable Invoice */}

                <div style={{ display: "none" }}>

                    <Invoice
                        ref={invoiceRef}
                        bill={selectedBill}
                    />

                </div>

            </div>

        </div>
        
       </div>
    );

}

export default BillManagement;