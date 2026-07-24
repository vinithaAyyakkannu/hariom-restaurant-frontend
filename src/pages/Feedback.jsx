import { useState } from "react";
import axios from "axios";
import {
    FaUser,
    FaCommentDots,
    FaPaperPlane
} from "react-icons/fa";
import "./Feedback.css";

function Feedback() {

    const [customerName, setCustomerName] = useState("");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);

    const submitFeedback = async () => {

        if (customerName.trim() === "") {
            alert("Please enter Customer Name");
            return;
        }

        if (comment.trim() === "") {
            alert("Please enter your feedback");
            return;
        }

        try {

            setLoading(true);

            await axios.post(
                "https://hariom-restaurant-backend-3.onrender.com/api/feedback",
                {
                    customerName,
                    rating,
                    comments:comment
                }
            );

            alert("🎉 Thank you for your feedback!");

            setCustomerName("");
            setComment("");
            setRating(5);

        } catch (error) {

            console.log(error);

            alert("Unable to submit feedback.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="feedback-page">

            <div className="feedback-card">

                <h1>Customer Feedback</h1>

                <p>
                    We'd love to hear about your dining experience.
                </p>

                <label>Customer Name</label>

                <div className="input-box">

                    <FaUser className="input-icon"/>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={customerName}
                        onChange={(e)=>setCustomerName(e.target.value)}
                    />

                </div>

                <label>Rating</label>

                <div className="rating">

                    {[1,2,3,4,5].map((star)=>(

                        <span
                            key={star}
                            className={rating>=star ? "active" : ""}
                            onClick={()=>setRating(star)}
                        >
                            ⭐
                        </span>

                    ))}

                </div>

                <label>Your Feedback</label>

                <div className="input-box textarea-box">

                    <FaCommentDots className="input-icon"/>

                    <textarea

                        rows="5"

                        placeholder="Share your experience..."

                        value={comment}

                        onChange={(e)=>setComment(e.target.value)}

                    />

                </div>

                <button
                    onClick={submitFeedback}
                    disabled={loading}
                >

                    <FaPaperPlane/>

                    {loading ? " Submitting..." : " Submit Feedback"}

                </button>

            </div>

        </div>

    );

}

export default Feedback;