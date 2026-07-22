import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import WaiterNavbar from "../components/WaiterNavbar";
import { getTables } from "../services/tableService";
import "./WaiterPOS.css";

function WaiterPOS() {

    const [tables, setTables] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadTables();
    }, []);

    const loadTables = async () => {
        try {
            const response = await getTables();
            setTables(response.data);
        } catch (error) {
            console.error(error);
            alert("Failed to load tables");
        }
    };

    const openTable = (table) => {
        navigate(`/waiter/menu/${table.tableNumber}`);
    };

    const runningTables = tables.filter(
        table => table.status !== "AVAILABLE"
    );

    const availableTables = tables.filter(
        table => table.status === "AVAILABLE"
    );

    return (
        <>
            <WaiterNavbar />

            <div className="waiter-page">

                {/* Header */}

                <div className="page-header">

                    <div>

                        <h1> Hari Om Dosa</h1>

                        <p>Welcome Waiter 👋</p>

                    </div>

                </div>

                {/* Running Tables */}

                <h2 className="section-title">

                    Running Tables

                </h2>

                <div className="table-grid">

                    {runningTables.length > 0 ? (

                        runningTables.map((table) => (

                            <div
                                key={table.id}
                                className="table-card occupied"
                            >

                                <div className="table-no">

                                    {table.tableNumber}

                                </div>

                                <img
                                    src="/images/table.png"
                                    alt="Table"
                                    className="table-image"
                                />

                                <div className="table-seat">

                                    👥 Seats : {table.seats}

                                </div>

                                <div className="status occupied-status">

                                    Occupied

                                </div>

                                <div className="running-buttons">

                                    <button
                                        className="free-btn"
                                        onClick={() => openTable(table)}
                                    >
                                        Free Table
                                    </button>

                                    <button
                                        className="change-btn"
                                    >
                                        Change Table
                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <p className="empty-text">

                            No Running Tables

                        </p>

                    )}

                </div>

                {/* Available Tables */}

                <h2 className="section-title">

                    Available Tables

                </h2>

                <div className="table-grid">

                    {availableTables.map((table) => (

                        <div
                            key={table.id}
                            className="table-card available"
                            onClick={() => openTable(table)}
                        >

                            <div className="table-no">

                                {table.tableNumber}

                            </div>

                            <img
                                src="/images/table.png"
                                alt="Table"
                                className="table-image"
                            />

                            <div className="table-seat">

                                👥 Seats : {table.seats}

                            </div>

                            <div className="status available-status">

                                Available

                            </div>

                        </div>

                    ))}

                </div>

                {/* Floating Button */}

               <button
    className="token-btn"
    onClick={() => navigate("/parcel")}
>
    + Token Order
</button>

            </div>

        </>
    );

}

export default WaiterPOS;