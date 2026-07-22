import React from "react";
import "./TableCard.css";

const TableCard = ({ table, onFreeTable }) => {

    const available = table.status === "AVAILABLE";

    return (

        <div className={`table-card ${available ? "available" : "occupied"}`}>

            <div className="status-badge">
                {available ? "🟢 Available" : "🔴 Occupied"}
            </div>

            <div className="table-image">
                <img
                    src="/images/table.png"
                    alt="Restaurant Table"
                />
            </div>

            <h2 className="table-title">
                Table {table.tableNumber}
            </h2>

            <div className="table-info">

                <div className="info-row">
                    <span>🪑 Seats</span>
                    <strong>{table.seats}</strong>
                </div>

                <div className="info-row">
                    <span>📌 Status</span>

                    <strong className={available ? "available-text" : "occupied-text"}>
                        {table.status}
                    </strong>

                </div>

            </div>

            <button
                className={available ? "open-btn" : "free-btn"}
                onClick={() => onFreeTable(table.tableNumber)}
            >
                {available ? "Open Table" : "Free Table"}
            </button>

        </div>

    );

};

export default TableCard;