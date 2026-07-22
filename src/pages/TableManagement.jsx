import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
    getTables,
    addTable,
    updateTable,
    deleteTable
} from "../services/tableService";

import "./Table.css";

function TableManagement() {

    const [tables, setTables] = useState([]);

    const [tableNumber, setTableNumber] = useState("");

    const [seats, setSeats] = useState("");

    const [editId, setEditId] = useState(null);

    useEffect(() => {
        loadTables();
    }, []);

    const loadTables = async () => {

        const response = await getTables();

        setTables(response.data);

    };

    const saveTable = async () => {

        const table = {

            tableNumber,
            seats

        };

        if (editId == null) {

            await addTable(table);

            alert("Table Added Successfully");

        } else {

            await updateTable(editId, table);

            alert("Table Updated Successfully");

        }

        resetForm();

        loadTables();

    };

    const editTable = (table) => {

        setEditId(table.id);

        setTableNumber(table.tableNumber);

        setSeats(table.seats);

    };

    const removeTable = async (id) => {

        if (window.confirm("Delete Table?")) {

            await deleteTable(id);

            loadTables();

        }

    };

    const resetForm = () => {

        setEditId(null);

        setTableNumber("");

        setSeats("");

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="table-page">

                    <h2>Restaurant Tables</h2>

                    <div className="table-form">

                        <input
                            type="number"
                            placeholder="Table Number"
                            value={tableNumber}
                            onChange={(e)=>setTableNumber(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Seats"
                            value={seats}
                            onChange={(e)=>setSeats(e.target.value)}
                        />

                        <button onClick={saveTable}>

                            {editId ? "Update" : "Add"}

                        </button>

                    </div>

                    <table>

                        <thead>

                        <tr>

                            <th>ID</th>

                            <th>Table</th>

                            <th>Seats</th>

                            <th>Status</th>

                            <th>QR Code</th>

                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {

                            tables.map(table=>(

                                <tr key={table.id}>

                                    <td>{table.id}</td>

                                    <td>{table.tableNumber}</td>

                                    <td>{table.seats}</td>

                                    <td>

                                        {

                                            table.active

                                            ? "✅ Active"

                                            : "❌ Inactive"

                                        }

                                    </td>

                                    <td>

                                        {

                                            table.qrCode ?

                                            <img
                                                src={table.qrCode}
                                                width="70"
                                                alt=""
                                            />

                                            :

                                            "No QR"

                                        }

                                    </td>

                                    <td>

                                        <button
                                            className="edit-btn"
                                            onClick={()=>editTable(table)}
                                        >

                                            Edit

                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={()=>removeTable(table.id)}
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

export default TableManagement;