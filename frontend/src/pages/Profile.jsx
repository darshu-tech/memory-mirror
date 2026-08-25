import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Profile() {

    const navigate = useNavigate();

    const {
        darkMode,
        toggleTheme
    } = useTheme();

    const handleLogout = () => {

        localStorage.removeItem("user");

        navigate("/");

    };

    return (

        <div
            style={{
                ...styles.container,
                background: darkMode
                    ? "linear-gradient(135deg,#0F172A,#1E293B)"
                    : "#EEF2FF",
                color: darkMode ? "#F8FAFC" : "#111827"
            }}
        >

            <div
                style={{
                    ...styles.card,
                    background: darkMode
                        ? "#1E293B"
                        : "#FFFFFF"
                }}
            >

                <button
                    style={{
                        ...styles.backButton,
                        background: darkMode
                            ? "#374151"
                            : "#4F46E5"
                    }}
                    onClick={() => navigate("/dashboard")}
                >
                    ← Back to Dashboard
                </button>

                <div style={styles.profileHeader}>

                    <div style={styles.avatar}>
                        👤
                    </div>

                    <h1>
                        My Profile
                    </h1>

                    <p
                        style={{
                            color: darkMode
                                ? "#CBD5E1"
                                : "#6B7280"
                        }}
                    >
                        Manage your Memory Mirror profile.
                    </p>

                </div>

                <div style={styles.infoGrid}>

                    <div
                        style={{
                            ...styles.infoCard,
                            background: darkMode
                                ? "#273449"
                                : "#F8FAFC"
                        }}
                    >

                        <span style={styles.icon}>
                            👤
                        </span>

                        <div>

                            <h3>Name</h3>

                            <p>
                                Darshan
                            </p>

                        </div>

                    </div>

                    <div
                        style={{
                            ...styles.infoCard,
                            background: darkMode
                                ? "#273449"
                                : "#F8FAFC"
                        }}
                    >

                        <span style={styles.icon}>
                            📧
                        </span>

                        <div>

                            <h3>Email</h3>

                            <p>
                                darshan@gmail.com
                            </p>

                        </div>

                    </div>

                    <div
                        style={{
                            ...styles.infoCard,
                            background: darkMode
                                ? "#273449"
                                : "#F8FAFC"
                        }}
                    >

                        <span style={styles.icon}>
                            🔒
                        </span>

                        <div>

                            <h3>Password</h3>

                            <p>
                                ••••••••
                            </p>

                        </div>

                    </div>

                    <div
                        style={{
                            ...styles.infoCard,
                            background: darkMode
                                ? "#273449"
                                : "#F8FAFC"
                        }}
                    >

                        <span style={styles.icon}>
                            🌙
                        </span>

                        <div>

                            <h3>Theme</h3>

                            <p>
                                {darkMode
                                    ? "Dark Mode"
                                    : "Light Mode"}
                            </p>

                        </div>

                    </div>

                </div>

                <div style={styles.actions}>

                    <button
                        style={{
                            ...styles.themeButton,
                            background: darkMode
                                ? "#F59E0B"
                                : "#4F46E5"
                        }}
                        onClick={toggleTheme}
                    >
                        {darkMode
                            ? "☀ Switch to Light Mode"
                            : "🌙 Switch to Dark Mode"}
                    </button>

                    <button
                        style={styles.logoutButton}
                        onClick={handleLogout}
                    >
                        🚪 Logout
                    </button>

                </div>

            </div>

        </div>

    );

}

const styles = {

    container: {
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "'Poppins', Arial, sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        transition: "0.4s ease"
    },

    card: {
        width: "100%",
        maxWidth: "900px",
        padding: "40px",
        borderRadius: "24px",
        boxShadow: "0 18px 40px rgba(0,0,0,0.20)",
        transition: "0.3s ease"
    },

    backButton: {
        border: "none",
        color: "white",
        padding: "12px 18px",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "14px",
        marginBottom: "30px"
    },

    profileHeader: {
        textAlign: "center",
        marginBottom: "35px"
    },

    avatar: {
        width: "90px",
        height: "90px",
        borderRadius: "50%",
        background: "#4F46E5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "42px",
        margin: "0 auto 20px"
    },

    infoGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
        gap: "20px",
        marginBottom: "35px"
    },

    infoCard: {
        padding: "22px",
        borderRadius: "16px",
        display: "flex",
        alignItems: "center",
        gap: "18px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
    },

    icon: {
        fontSize: "30px"
    },

    actions: {
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        flexWrap: "wrap"
    },

    themeButton: {
        border: "none",
        color: "white",
        padding: "14px 22px",
        borderRadius: "12px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "15px"
    },

    logoutButton: {
        border: "none",
        background: "#EF4444",
        color: "white",
        padding: "14px 22px",
        borderRadius: "12px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "15px"
    }

};

export default Profile;