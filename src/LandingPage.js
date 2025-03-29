import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Simulate loader animation
        setTimeout(() => {
            const loader = document.getElementById("loader");
            if (loader) loader.classList.add("hidden");

            const headerAmbulance = document.querySelector(".ambulance");
            if (headerAmbulance) {
                headerAmbulance.style.display = "block";
                headerAmbulance.classList.add("entering");
            }
        }, 3500);

        // Create plus signs in the hero section
        const heroSection = document.querySelector(".hero");
        const plusContainer = document.createElement("div");
        plusContainer.classList.add("plus-container");
        heroSection.appendChild(plusContainer);

        const createPlus = () => {
            const plus = document.createElement("div");
            plus.classList.add("plus");
            plus.innerHTML = "+";
            plus.style.left = `${Math.random() * 100}%`;
            plus.style.top = `${Math.random() * 100}%`;
            plus.style.fontSize = `${Math.random() * 20 + 10}px`;
            plus.style.animationDuration = `${Math.random() * 3 + 3}s`;

            plusContainer.appendChild(plus);

            setTimeout(() => plus.remove(), 5000);
        };

        const interval = setInterval(createPlus, 700);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="landing-page">
            {/* Loader */}
            <div className="loader" id="loader">
                <div className="loader-container">
                    <img src="https://media-hosting.imagekit.io//e4be475de6af48f0/screenshot_1742712962497.png?Expires=1837320963&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=q4bkLnUJt6x8BAeDem0ud450jtMIiJus0b3su55oOV3JY0N7G6Gu0HaDGqyKpG2Wm0anSnQYp6dsuAJ8tvlzclqFX2r6z0F3tP3SlZ8SMiyUb34H1Bq7GAOs4FB-8GK92Qy6qLIWVxBtRG~AlU2O840Tr9VDeyHmhE4TSBB~YOnRF2Cvt1PKuWCzFaXD4e4TwjbDE9ThBwHLKdq70oR8O1jfX8N02yf6OKDoIJjIrBD6KIA226myW0z3zacEModjy8CxrDOG6hSMwkPAopqXL~I9j8b1zETI90ufAv4kNLydO3kdJWs~aJ91wm05PtAG4eIMHooP0OuGTaigjzSLpQ__" alt="Loading Ambulance" className="loader-ambulance" />
                </div>
            </div>

            {/* Header */}
            <header className="header">
                <div className="logo-container" onClick={() => window.location.reload()}>
                    <img src="https://media-hosting.imagekit.io//01ab8b881b4545e2/screenshot_1742713015823.png?Expires=1837321016&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=Ce29SOeW9ZBwoYDHuyXegWidfetyXIAhd1CgyKl7hjFGDstQGwlzZ5WTIXX4p~VOPQ008QYwEbwQr-74HU~JFCVtsjwjsvzOdyfwVOVSkvDvde6aglvCrFY1DsobkuWUvTu2gg83Ku-NPUu-zCWZHpkArCC6bVwVlQ-PBcEMagmeVBLJv0vJ3cbNk3OsrHjU7LsHYZwH~3VrISPHQi5lP8VJXYX-Rxd2DWmtaP6ydEq6o~ZIc0BCzcx93znkFAadb-0IIw6PbcDXZ5Sej6J17a~b0lghT1TFhC33wjoRXD0HASGrfGqnmbsupYj~qtXL3e~QN-DVQE1Uke0qbkeJuQ__" alt="MediLocate+ Logo" className="logo" />
                    <h1 className="site-name">MediLocate+</h1>
                </div>
            </header>

            {/* Ambulance Animation */}
            <div className="ambulance-container">
                <img src="https://media-hosting.imagekit.io//e4be475de6af48f0/screenshot_1742712962497.png?Expires=1837320963&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=q4bkLnUJt6x8BAeDem0ud450jtMIiJus0b3su55oOV3JY0N7G6Gu0HaDGqyKpG2Wm0anSnQYp6dsuAJ8tvlzclqFX2r6z0F3tP3SlZ8SMiyUb34H1Bq7GAOs4FB-8GK92Qy6qLIWVxBtRG~AlU2O840Tr9VDeyHmhE4TSBB~YOnRF2Cvt1PKuWCzFaXD4e4TwjbDE9ThBwHLKdq70oR8O1jfX8N02yf6OKDoIJjIrBD6KIA226myW0z3zacEModjy8CxrDOG6hSMwkPAopqXL~I9j8b1zETI90ufAv4kNLydO3kdJWs~aJ91wm05PtAG4eIMHooP0OuGTaigjzSLpQ__" alt="Ambulance" className="ambulance" />
            </div>

            {/* Hero Section */}
            <div className="hero">
                <h1>Find The Nearest Hospital Instantly</h1>
                <p>Search for hospitals near you based on your needs.</p>
                <div className="buttons">
                    <button className="emergency" onClick={() => navigate("/emergency")}>🚑 Emergency</button>
                    <button className="non-emergency" onClick={() => navigate("/non-emergency")}>👨‍⚕ Non-Emergency</button>
                </div>
            </div>

            {/* Cards Section */}
            <div className="landing-cards">
                <div className="landing-card" style={{ backgroundImage: "url('https://media-hosting.imagekit.io//f7c7aed7f71c40f4/mission-bg.jpg?Expires=1837321204&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=xYJkvRDaWrshlFTHv~shbyY6i30mGIRlCze73BMPIXf7J3FnDi3EH5jAD~gbWgvMOv0g38yKtMg91qf7A0VrahqDq3bWFYuxYxMVpMffiQhouBzAgrv324TYUzWf3Z7eI158ehfKruphlPu48wOE06JQ5XaY6mrRix7esUpDw5ETQnnsbFe~MPjsN37s7JpPFfsOn3P~-zZj39r2ltIXKnbFW3VC6~a-IiD6M5~MeUGaqXVPfDTFqJh9xbKa07K2q13B771wWmHzyTs4nzFYnTAoV7RYwQt3qOUuRRMkYcKMNUCv-XlPF9dIx~MnODmL7ZVwWQCdTFfrRI30V6HNJQ__')" }}>
                    <h3>Our Mission</h3>
                    <p>We strive to provide quick and reliable hospital location services for all medical needs.</p>
                </div>
                <div className="landing-card" style={{ backgroundImage: "url('https://media-hosting.imagekit.io//6e1f5eece82f43b1/why-choose-bg.jpg?Expires=1837321299&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=jkomFQLIqfMDzJgeXGf3xm-5B13UB~1cANewYJBd-7fkaJlB76qSNN0ZG1VWxo~JTBV05pf~Bl~~3T8S0pJFAS0SX40m8edBoOqaJby5CB0mFf2kspKLL2O0maiV1k5E6hNhP51~EsRz3CEX~9ncFylpRY3vM02xwza321ZF1fgStMFWPovNcsTWGSA7n87qqkuXvUV4MljgsmPU-saLq0yCNI8pCf4PT2VNOEShvQRomZC5haFXzJpjmjZ64RoK6Io-PNoKenmC~XEDIdBN6ObI~KJw0x8Wj3omJuFHqaj94AtS19fZvOP-IPuUXE~AwdlAruBFbBoBpsewIOgbcQ__')" }}>
                    <h3>Why Choose Us?</h3>
                    <p>Accurate data, real-time updates, and user-friendly interface to assist you in emergencies.</p>
                </div>
                <div className="landing-card" style={{ backgroundImage: "url('https://media-hosting.imagekit.io//59845dc23baf488b/how-it-works-bg.jpg?Expires=1837321237&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=q9Adp8mnGogSaD8nOk3L9vxMIYypmpuFxTW6252t2cDkei-I7SlJHQzavCKng0eJnnZBSmZP1A8gRWYOKKkndJPcK1GCtLlPEfxdqoINHadxROFe-v0h27ikL3cbpjfFv2PCg3mWTfoiPIIRpaH9z82zytmwIv1thQFS-oCuangYOvwaKbksucSrOTQo5EsfawqrtydHclczWYezerwqTe8pvt2OCHQA9T0ASLFawE6Nn99vTLrroofQVBod5nOZbFjkm7Ak5mlugPqXZLdvzlECQcA-DAsONGzC5It8OL9joX66AlO1fw9pxjJFIIj~2Ji6esOQ2s5qqxNVPZmKfw__')" }}>
                    <h3>How It Works</h3>
                    <p>Enter your location, choose the type of service, and get a list of the nearest hospitals instantly.</p>
                </div>
            </div>

            {/* Footer Section */}
            <footer className="footer">
                <h3>National Helpline Numbers:</h3>
                <ul className="helpline-list">
                    <li>🚑 Ambulance: <strong>108</strong></li>
                    <li>🔥 Fire: <strong>101</strong></li>
                    <li>👮 Police: <strong>100</strong></li>
                    <li>📞 General Helpline: <strong>112</strong></li>
                </ul>
                <p className="disclaimer">⚠ Disclaimer: This service provides hospital location assistance and does not replace professional medical advice.</p>
            </footer>
        </div>
    );
};

export default LandingPage;