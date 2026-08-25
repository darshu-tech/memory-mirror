import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Login() {

    const navigate = useNavigate();

    const { darkMode, toggleTheme } = useTheme();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            await api.post("/auth/login", {

                email,
                password

            });

            navigate("/dashboard");

        }

        catch (error) {

            console.log(error);

            alert("Login Failed");

        }

    };

    return (

        <div
            style={{
                ...styles.container,
                background: darkMode
                    ? "#111827"
                    : "#EEF2FF"
            }}
        >

            <button
                style={styles.themeButton}
                onClick={toggleTheme}
            >
                {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
            </button>

            <div
                style={{
                    ...styles.card,
                    background: darkMode
                        ? "#1F2937"
                        : "white",
                    color: darkMode
                        ? "white"
                        : "#111827"
                }}
            >

                <h1 style={styles.logo}>
                    🧠 Memory Mirror
                </h1>

                <p
                    style={{
                        ...styles.subtitle,
                        color: darkMode
                            ? "#D1D5DB"
                            : "#6B7280"
                    }}
                >
                    Welcome Back!
                </p>

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    style={{
                        ...styles.input,
                        background: darkMode
                            ? "#374151"
                            : "white",
                        color: darkMode
                            ? "white"
                            : "#111827",
                        border: darkMode
                            ? "1px solid #4B5563"
                            : "1px solid #D1D5DB"
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    style={{
                        ...styles.input,
                        background: darkMode
                            ? "#374151"
                            : "white",
                        color: darkMode
                            ? "white"
                            : "#111827",
                        border: darkMode
                            ? "1px solid #4B5563"
                            : "1px solid #D1D5DB"
                    }}
                />

                <button
                    style={styles.button}
                    onClick={handleLogin}
                >
                    🔐 Login
                </button>

            </div>

        </div>

    );

}

const styles = {

    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        transition: "0.3s",
        position: "relative"
    },

    themeButton: {
        position: "absolute",
        top: "30px",
        right: "30px",
        padding: "10px 18px",
        border: "none",
        borderRadius: "10px",
        background: "#4F46E5",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold"
    },

    card: {
        width: "380px",
        padding: "40px",
        borderRadius: "18px",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,.15)",
        transition: "0.3s"
    },

    logo: {
        marginBottom: "10px"
    },

    subtitle: {
        marginBottom: "30px"
    },

    input: {
        width: "100%",
        padding: "13px",
        marginBottom: "18px",
        borderRadius: "10px",
        fontSize: "15px",
        boxSizing: "border-box",
        outline: "none"
    },

    button: {
        width: "100%",
        padding: "13px",
        border: "none",
        borderRadius: "10px",
        background: "#4F46E5",
        color: "white",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s"
    }

};

export default Login;