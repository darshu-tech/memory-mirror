import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Dashboard() {

    const navigate = useNavigate();

    const {
        darkMode,
        toggleTheme
    } = useTheme();

    return (

        <div
            style={{
                ...styles.container,
                background: darkMode ? "#111827" : "#F4F6FC",
                color: darkMode ? "white" : "#111827"
            }}
        >

            <div style={styles.header}>

                <div>

                    <h1>🧠 Memory Mirror</h1>

                    <h2>Welcome Darshan 👋</h2>

                </div>

                <button
                    style={{
                        ...styles.toggleButton,
                        background: darkMode ? "#FBBF24" : "#4F46E5"
                    }}
                    onClick={toggleTheme}
                >
                    {darkMode ? "☀ Light" : "🌙 Dark"}
                </button>

            </div>

            <div style={styles.grid}>

                <div
                    style={{
                        ...styles.card,
                        background: darkMode ? "#1F2937" : "white",
                        color: darkMode ? "white" : "#111827"
                    }}
                    onClick={() => navigate("/journal")}
                >
                    <h3>📝 New Journal</h3>
                    <p>Write today's memories.</p>
                </div>

                <div
                    style={{
                        ...styles.card,
                        background: darkMode ? "#1F2937" : "white",
                        color: darkMode ? "white" : "#111827"
                    }}
                    onClick={() => navigate("/journal-history")}
                >
                    <h3>📚 Journal History</h3>
                    <p>View all your journals.</p>
                </div>

                <div
                    style={{
                        ...styles.card,
                        background: darkMode ? "#1F2937" : "white",
                        color: darkMode ? "white" : "#111827"
                    }}
                    onClick={() => navigate("/journal-calendar")}
                >
                    <h3>📅 Journal Calendar</h3>
                    <p>Browse journals by date.</p>
                </div>

                <div
                    style={{
                        ...styles.card,
                        background: darkMode ? "#1F2937" : "white",
                        color: darkMode ? "white" : "#111827"
                    }}
                    onClick={() => navigate("/mood-analytics")}
                >
                    <h3>😊 Mood Analytics</h3>
                    <p>See your mood analysis.</p>
                </div>

                <div
                    style={{
                        ...styles.card,
                        background: darkMode ? "#1F2937" : "white",
                        color: darkMode ? "white" : "#111827"
                    }}
                    onClick={() => navigate("/goals")}
                >
                    <h3>🎯 Goals</h3>
                    <p>Track your goals.</p>
                </div>

                <div
                    style={{
                        ...styles.card,
                        background: darkMode ? "#1F2937" : "white",
                        color: darkMode ? "white" : "#111827"
                    }}
                    onClick={() => navigate("/reflection")}
                >
                    <h3>🤖 AI Reflection</h3>
                    <p>See your personalized AI insights.</p>
                </div>

                <div
                    style={{
                        ...styles.card,
                        background: darkMode ? "#1F2937" : "white",
                        color: darkMode ? "white" : "#111827"
                    }}
                    onClick={() => navigate("/profile")}
                >
                    <h3>⚙ Profile</h3>
                    <p>Manage your profile.</p>
                </div>

            </div>

        </div>

    );

}

const styles = {

    container: {
        padding: "40px",
        minHeight: "100vh",
        fontFamily: "Arial",
        transition: "0.3s"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "35px"
    },

    toggleButton: {
        border: "none",
        color: "white",
        padding: "12px 20px",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "15px",
        transition: "0.3s"
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "22px",
        marginTop: "30px"
    },

    card: {
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
        cursor: "pointer",
        transition: "all .3s ease"
    }

};

export default Dashboard;