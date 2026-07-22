import { useState, useEffect } from "react";
import "./ParcelPaymentModal.css";

function ParcelPaymentModal({
    open,
    total,
    onClose,
    onConfirm
}) {

    const [customerName, setCustomerName] = useState("");
    const [mobile, setMobile] = useState("");
    const [discount, setDiscount] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState("CASH");

    useEffect(() => {

        if(open){

            setCustomerName("");
            setMobile("");
            setDiscount(0);
            setPaymentMethod("CASH");

        }

    }, [open]);

    if(!open) return null;

    const finalAmount = total - Number(discount || 0);

    return (

        <div className="payment-overlay">

            <div className="payment-box">

                <h2>Select Order Type</h2>

                <h3>🛍 Parcel Order</h3>

                <input
                    type="text"
                    placeholder="Customer Name"
                    value={customerName}
                    onChange={(e)=>setCustomerName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Mobile Number"
                    value={mobile}
                    onChange={(e)=>setMobile(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Discount"
                    value={discount}
                    onChange={(e)=>setDiscount(e.target.value)}
                />

                <h3>Total : ₹ {finalAmount}</h3>

                <div className="payment-options">

                    <label>

                        <input
                            type="radio"
                            checked={paymentMethod==="CASH"}
                            onChange={()=>setPaymentMethod("CASH")}
                        />

                        Cash

                    </label>

                    <label>

                        <input
                            type="radio"
                            checked={paymentMethod==="ONLINE"}
                            onChange={()=>setPaymentMethod("ONLINE")}
                        />

                        Online

                    </label>

                    <label>

                        <input
                            type="radio"
                            checked={paymentMethod==="PARTIAL"}
                            onChange={()=>setPaymentMethod("PARTIAL")}
                        />

                        Partial

                    </label>

                </div>

                <div className="payment-buttons">

                    <button
                        className="later-btn"
                        onClick={onClose}
                    >
                        Pay Later
                    </button>

                    <button
                        className="confirm-btn"
                        onClick={()=>{

                            onConfirm({

                                customerName,

                                mobile,

                                discount,

                                paymentMethod,

                                total:finalAmount

                            });

                        }}
                    >
                        Confirm
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ParcelPaymentModal;