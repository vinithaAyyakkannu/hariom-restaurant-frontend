import { useEffect, useState } from "react";
import {
    getTableStatus,
    freeTable,
    changeTable
} from "../services/waiterTableService";

import "./RunningTables.css";

function RunningTables() {

    const [tables, setTables] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedTable, setSelectedTable] = useState(null);
    const [newTable, setNewTable] = useState("");

    useEffect(() => {
        loadTables();
    }, []);

    const loadTables = async () => {

        try {

            const response = await getTableStatus();

            setTables(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleFreeTable = async (tableNumber) => {

        try {

            await freeTable(tableNumber);

            alert("Table Freed Successfully");

            loadTables();

        } catch (error) {

            console.log(error);

        }

    };

    const handleChangeTable = (table) => {

        setSelectedTable(table);

        setShowModal(true);

    };

    const handleConfirmChange = async () => {

        if (!newTable) {

            alert("Please Select New Table");

            return;

        }

        try {

            await changeTable(
                selectedTable.tableNumber,
                newTable
            );

            alert("Table Changed Successfully");

            setShowModal(false);

            setSelectedTable(null);

            setNewTable("");

            loadTables();

        } catch (error) {

            console.log(error);

            alert("Unable To Change Table");

        }

    };

    return (

    <div className="tables-page">

        <div className="page-header">

            <div>
                <h1>🍽 Hari Om Dosa</h1>
                <p>Welcome Waiter 👋</p>
            </div>

        </div>

        {/* Running Tables */}

        <h2 className="section-title">

            Running Tables

        </h2>

        <div className="table-grid">

            {tables
                .filter(table => table.status === "OCCUPIED")
                .map(table => (

                    <div
                        key={table.tableId}
                        className="running-card"
                    >

                        <div className="table-number">

                            Table {table.tableNumber}

                        </div>

                        <img
                            src="/images/occupied-table.png"
                            alt=""
                            className="table-image"
                        />

                        <div className="occupied">

                            Occupied

                        </div>

                        <button
    className="open-btn"
    onClick={() =>
        navigate(`/waiter/menu/${table.tableNumber}`)
    }
>
    🍽 Open Table
</button>

                    </div>

                ))}

        </div>

        {/* Available Tables */}

        <h2 className="section-title">

            Available Tables

        </h2>

        <div className="table-grid">

            {tables
                .filter(table => table.status === "AVAILABLE")
                .map(table => (

                    <div
                        key={table.tableId}
                        className="table-card"
                    >

                        <div className="table-number">

                            Table {table.tableNumber}

                        </div>

                        <img
                            src="/images/table.png"
                            alt=""
                            className="table-image"
                        />

                        <p className="seat-text">

                            👥 {table.seats} Seats

                        </p>

                        <div className="available">

                            Available

                        </div>

                    </div>

                ))}

        </div>

        {/* Change Table Modal */}

        {

            showModal && selectedTable && (

                <div className="modal-overlay">

                    <div className="modal-box">

                        <h2>

                            Change Table

                        </h2>

                        <p>

                            Current Table :
                            <strong>

                                Table {selectedTable.tableNumber}

                            </strong>

                        </p>

                        <select
                            value={newTable}
                            onChange={(e)=>
                                setNewTable(e.target.value)
                            }
                        >

                            <option value="">

                                Select New Table

                            </option>

                            {

                                tables

                                    .filter(
                                        table =>
                                            table.status==="AVAILABLE"
                                    )

                                    .map(table=>(

                                        <option
                                            key={table.tableId}
                                            value={table.tableNumber}
                                        >

                                            Table {table.tableNumber}

                                        </option>

                                    ))

                            }

                        </select>

                        <div className="modal-buttons">

                            <button
                                className="change-btn"
                                onClick={handleConfirmChange}
                            >

                                Confirm

                            </button>

                            <button
                                className="cancel-btn"
                                onClick={() => {

                                    setShowModal(false);

                                    setSelectedTable(null);

                                    setNewTable("");

                                }}
                            >

                                Cancel

                            </button>

                        </div>

                    </div>

                </div>

            )

        }

    </div>

);
}

export default RunningTables;