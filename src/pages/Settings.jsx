import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
    getSettings,
    saveSettings
} from "../services/settingsService";

import "./Settings.css";

function Settings() {

    const [settings, setSettings] = useState({
        hotelName: "",
        ownerName: "",
        phone: "",
        email: "",
        address: "",
        paymentQr: "",
        thankYouMessage: ""
    });

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {

        try {

            const response = await getSettings();

            if (response.data) {
                setSettings(response.data);
            }

        } catch (error) {
            console.log(error);
        }

    };

    const handleChange = (e) => {

        setSettings({
            ...settings,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await saveSettings(settings);

            alert("Restaurant Settings Saved Successfully");

        } catch (error) {

            console.log(error);

            alert("Unable to Save Settings");

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="settings-page">

                    <div className="settings-container">

                        <h2>⚙ Restaurant Settings</h2>

                        <p>
                            Update your restaurant information displayed on bills,
                            invoices and customer pages.
                        </p>

                        <form className="settings-form" onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label>Restaurant Name</label>
                                <input
                                    type="text"
                                    name="hotelName"
                                    placeholder="Hari Om Dosa"
                                    value={settings.hotelName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Owner Name</label>
                                <input
                                    type="text"
                                    name="ownerName"
                                    placeholder="Owner Name"
                                    value={settings.ownerName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    placeholder="9876543210"
                                    value={settings.phone}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="restaurant@email.com"
                                    value={settings.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group full-width">
                                <label>Restaurant Address</label>
                                <textarea
                                    name="address"
                                    placeholder="Restaurant Address"
                                    value={settings.address}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group full-width">
                                <label>Payment QR Image URL</label>
                                <input
                                    type="text"
                                    name="paymentQr"
                                    placeholder="https://..."
                                    value={settings.paymentQr}
                                    onChange={handleChange}
                                />
                            </div>

                            {settings.paymentQr && (

                                <div className="form-group full-width">

                                    <label>QR Preview</label>

                                   <img
    src={settings.paymentQr}
    alt="Payment QR"
    className="qr-image"
/>

                                </div>

                            )}

                            <div className="form-group full-width">

                                <label>Thank You Message</label>

                                <textarea
                                    name="thankYouMessage"
                                    placeholder="Thank you for visiting Hari Om Dosa..."
                                    value={settings.thankYouMessage}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="button-row">

                                <button
    type="submit"
    className="settings-btn"
>
    💾 Save Settings
</button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Settings;