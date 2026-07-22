import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-title">
        <h5>CONTACT US</h5>
        <h2>Visit HariOm Dosa</h2>
        <p>We'd love to serve you. Visit us or contact us anytime.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-box">
            <FaMapMarkerAlt className="icon" />
            <div>
              <h3>Address</h3>
              <p>Rajkot, Gujarat, India</p>
            </div>
          </div>

          <div className="info-box">
            <FaPhoneAlt className="icon" />
            <div>
              <h3>Phone</h3>
              <p>+91 9898296141</p>
            </div>
          </div>

          <div className="info-box">
            <FaEnvelope className="icon" />
            <div>
              <h3>Email</h3>
              <p>hariomdosa@gmail.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaClock className="icon" />
            <div>
              <h3>Opening Hours</h3>
              <p>6:00 PM - 11:00 PM</p>
            </div>
          </div>

        </div>

          <div className="map-box">
  <iframe
    title="Hari Om Dhosa"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.0851567490954!2d70.78437367474865!3d22.274763843821606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959ca41c602e97b%3A0x637b5bf98f8e018d!2sHari%20Om%20Dhosa!5e0!3m2!1sen!2sin!4v1784199006009!5m2!1sen!2sin"
    width="100%"
    height="450"
    style={{ border: 0, borderRadius: "15px" }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  ></iframe>
</div>

      </div>

    </section>
  );
}

export default Contact;