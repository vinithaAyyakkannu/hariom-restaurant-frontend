import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
  getFeedbacks,
  addFeedback,
  deleteFeedback,
} from "../services/feedbackService";

import "./FeedbackManagement.css";

function FeedbackManagement() {
  const [feedbacks, setFeedbacks] = useState([]);

  const [formData, setFormData] = useState({
    customerName: "",
    rating: "5",
    comments: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const loadFeedbacks = async () => {
    try {
      const response = await getFeedbacks();
      setFeedbacks(response.data);
    } catch (error) {
      console.error(error);
      alert("Unable to load feedback.");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.customerName.trim() === "") {
      alert("Please enter customer name");
      return;
    }

    if (formData.comments.trim() === "") {
      alert("Please enter comments");
      return;
    }

    try {
      setLoading(true);

      await addFeedback(formData);

      alert("Feedback Added Successfully");

      setFormData({
        customerName: "",
        rating: "5",
        comments: "",
      });

      loadFeedbacks();
    } catch (error) {
      console.error(error);
      alert("Unable to add feedback.");
    } finally {
      setLoading(false);
    }
  };

  const removeFeedback = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this feedback?"
    );

    if (!confirmDelete) return;

    try {
      await deleteFeedback(id);

      alert("Feedback Deleted Successfully");

      loadFeedbacks();
    } catch (error) {
      console.error(error);
      alert("Unable to delete feedback.");
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Topbar />

        <div className="feedback-page">
          <div className="feedback-container">
            <div className="feedback-header">
              <h2>⭐ Feedback Management</h2>
              <p>Manage customer feedback and ratings.</p>
            </div>

            {/* FORM */}

            <form
              className="feedback-form"
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                name="customerName"
                placeholder="Customer Name"
                value={formData.customerName}
                onChange={handleChange}
                required
              />

              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
              >
                <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4">⭐⭐⭐⭐ Very Good</option>
                <option value="3">⭐⭐⭐ Good</option>
                <option value="2">⭐⭐ Fair</option>
                <option value="1">⭐ Poor</option>
              </select>

              <input
                type="text"
                name="comments"
                placeholder="Customer Comments"
                value={formData.comments}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                disabled={loading}
              >
                {loading ? "Adding..." : "Add Feedback"}
              </button>
            </form>

            {/* TABLE */}

            <div className="table-wrapper">
              <table className="feedback-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Rating</th>
                    <th>Comments</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {feedbacks.length > 0 ? (
                    feedbacks.map((feedback) => (
                      <tr key={feedback.id}>
                        <td>{feedback.id}</td>

                        <td>{feedback.customerName}</td>

                        <td className="rating-cell">
                          {"⭐".repeat(feedback.rating)}
                        </td>

                        <td className="comment-cell">
    <div className="comment-box">
        {feedback.comments}
    </div>
</td>

                        <td>
                          <button
                            className="delete-btn"
                            onClick={() =>
                              removeFeedback(feedback.id)
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="empty-row"
                      >
                        No Feedback Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* FOOTER */}

            <div className="feedback-footer">
              Total Feedback : <strong>{feedbacks.length}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeedbackManagement;