import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MenuSection from "../components/MenuSection";
import About from "../components/About";
import WhyChoose from "../components/WhyChoose";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { getRestaurantSettings } from "../services/restaurantSettingsService";
function Home() {
    const [settings, setSettings] = useState({});

    useEffect(() => {
        const loadSettings = async () => {
            try {
                const response = await getRestaurantSettings();
                setSettings(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        loadSettings();
    }, []);

    return (
        <>
            <Navbar />
            <Hero />
            <MenuSection />
            <About />
            <WhyChoose />
            <Contact />
            <Footer />
        </>
    );
}

export default Home;