import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getSalesReport } from "../services/reportService";
import { exportSalesReport } from "../utils/exportPdf";
import "./Reports.css";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
);

function Reports() {

    const [stats, setStats] = useState({
        totalOrders: 0,
        completedOrders: 0,
        totalSales: 0,
        averageOrderValue: 0
    });

    const [filter, setFilter] = useState("today");

    const [fromDate, setFromDate] = useState("");

    const [toDate, setToDate] = useState("");

   useEffect(() => {

    if (filter !== "custom") {

        loadReport();

    }

    }, [filter]);

    const loadReport = async () => {

        try {

            const response = await getSalesReport(
                filter,
                fromDate,
                toDate
            );

            setStats(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const barData = {

        labels: [

            "Orders",
            "Completed",
            "Sales",
            "Average"

        ],

       datasets: [
    {
        label: "Sales Report",
        data: [
            stats.totalOrders,
            stats.completedOrders,
            Number(stats.totalSales || 0),
            Number(stats.averageOrderValue || 0),
        ],
        backgroundColor: [
            "#3b82f6",
            "#10b981",
            "#f59e0b",
            "#ef4444",
        ],
        borderRadius: 8,
    },
],


    };

    const pieData = {

        labels: [

            "Completed",
            "Pending"

        ],

        datasets: [
    {
        data: [
            stats.completedOrders,
            Math.max(stats.totalOrders - stats.completedOrders, 0),
        ],
        backgroundColor: [
            "#22c55e",
            "#d2b3c4",
        ],
    },
],

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="reports-page">

                    <h2>Reports Dashboard</h2>

                    {/* FILTER */}

                    <div className="report-filter">

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >

                            <option value="today">Today</option>

                            <option value="week">This Week</option>

                            <option value="month">This Month</option>

                            <option value="custom">Custom Range</option>

                        </select>

                        {

                            filter === "custom" && (

                                <>

                                    <input
                                        type="date"
                                        value={fromDate}
                                        onChange={(e) =>
                                            setFromDate(e.target.value)
                                        }
                                    />

                                    <input
                                        type="date"
                                        value={toDate}
                                        onChange={(e) =>
                                            setToDate(e.target.value)
                                        }
                                    />

                                </>

                            )

                        }

                       <button
    className="load-btn"
    onClick={loadReport}
>
    Load Report
</button>
<button
    className="pdf-btn"
    onClick={() => exportSalesReport(stats)}
>
    📄 Export PDF
</button>
                    </div>

                   {/* CARDS */}

<div className="cards">

    <div className="card">
        <h3>Total Orders</h3>
        <p>{stats.totalOrders}</p>
    </div>

    <div className="card">
        <h3>Completed Orders</h3>
        <p>{stats.completedOrders}</p>
    </div>

    <div className="card">
        <h3>Total Sales</h3>
        <p>
            ₹{" "}
            {Number(stats.totalSales || 0).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })}
        </p>
    </div>

    <div className="card">
        <h3>Average Order</h3>
        <p>
            ₹{" "}
            {Number(stats.averageOrderValue || 0).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })}
        </p>
    </div>

</div>

                    {/* CHARTS */}

                    <div className="charts">

                        <div className="chart-box">

                            <Bar data={barData} />

                        </div>

                        <div className="chart-box">

                            <Pie data={pieData} />

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Reports;