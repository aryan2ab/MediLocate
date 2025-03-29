import React from "react";
import { useNavigate } from "react-router-dom";

function NonEmergency() {
    const navigate = useNavigate();

    return (
        <div>
            {/* Background Video with Light Blur Effect */}
            <video autoPlay loop muted style={styles.backgroundVideo}>
                <source src="https://media-hosting.imagekit.io//2e692d2be38546bb/12526095_1920_1080_50fps.mp4?Expires=1836935135&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=l98nYOnGQNiNZJr3z3j38twBCugYy3GzIaktsgAt7ufSQoOpBM1CtiLQmDcIv1Z~cTpZCORxfitW0UCKaeKc2QWU~yAIPeFstY36Lk6~7w37SsbfWYrohXfPdrf8D7OYoUjVaEu1aiLdwfPUpHZxiQLFpAcy525QTtkEVOR-48EWo2OzZ0sXXYgsAk22awTd5nHuHPB3K44s4eARuZGOBM5DzJZvWLQ7yBtRKHbP618cnPKZHb8eXAmqfa3zuzzp0tDKjDIvQHY~NNCA2C~dbvYQq0-o9fKTT2OFx9KV4VhJA5VthsPIcy1fP4crURhdIpFadJEvbIfbvDfWOGX9sg__" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Button to navigate to the nearest hospital locator */}
            <button 
                onClick={() => navigate("/nearest-hospital")} 
                style={{ ...styles.button, top: "50%" }} // Adjusted top value
            >
                🚑 Find Nearest Hospital
            </button>

            {/* Button to open the map from indexw.html */}
            <button 
                onClick={() => window.location.href = "http://127.0.0.1:5501/indexw.html"} 
                style={{ ...styles.button, top: "70%", backgroundColor: "#8B0000" }} // Adjusted top value
            >
                🗺️ Open Map
            </button>
        </div>
    );
}

// Styles
const styles = {
    backgroundVideo: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        zIndex: 1,
        filter: "blur(3px)",
    },
    button: {
        position: "fixed",
        left: "50%",
        transform: "translate(-50%, -50%)",
        padding: "20px 40px",
        fontSize: "24px",
        fontWeight: "bold",
        backgroundColor: "#D2B48C",
        color: "white",
        border: "2px solid white",
        outline: "none",
        cursor: "pointer",
        borderRadius: "12px",
        transition: "all 0.3s ease",
        boxShadow: "0px 4px 15px rgba(210, 180, 140, 0.5)",
        zIndex: 2,
    }
};

export default NonEmergency;