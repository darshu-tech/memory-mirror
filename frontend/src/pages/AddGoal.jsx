import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useTheme } from "../context/ThemeContext";

function AddGoal() {

    const navigate = useNavigate();

    const { darkMode } = useTheme();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");

    const saveGoal = async () => {

        if (!title.trim()) {

            alert("Please enter a goal title.");
            return;

        }

        try {

            await api.post("/goals", {

                userEmail: "darshan@gmail.com",
                title,
                description,
                dueDate

            });

            alert("Goal Added Successfully");

            navigate("/goals");

        }

        catch (error) {

            console.log(error);

            alert("Failed to add goal");

        }

    };

    return (

        <div
            style={{
                ...styles.container,
                background: darkMode ? "#111827" : "#EEF2FF"
            }}
        >

            <div
                style={{
                    ...styles.card,
                    background: darkMode ? "#1F2937" : "white",
                    color: darkMode ? "white" : "#111827"
                }}
            >

                <h1>🎯 Add Goal</h1>

                <input
                    type="text"
                    placeholder="Goal Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{
                        ...styles.input,
                        background: darkMode ? "#374151" : "white",
                        color: darkMode ? "white" : "#111827",
                        border: darkMode
                            ? "1px solid #4B5563"
                            : "1px solid gray"
                    }}
                />

                <textarea
                    placeholder="Goal Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={{
                        ...styles.textarea,
                        background: darkMode ? "#374151" : "white",
                        color: darkMode ? "white" : "#111827",
                        border: darkMode
                            ? "1px solid #4B5563"
                            : "1px solid gray"
                    }}
                />

                <label
                    style={{
                        ...styles.label,
                        color: darkMode ? "#E5E7EB" : "#333"
                    }}
                >
                    📅 Due Date
                </label>

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    style={{
                        ...styles.input,
                        background: darkMode ? "#374151" : "white",
                        color: darkMode ? "white" : "#111827",
                        border: darkMode
                            ? "1px solid #4B5563"
                            : "1px solid gray"
                    }}
                />

                <button
                    style={styles.button}
                    onClick={saveGoal}
                >
                    💾 Save Goal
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
        padding: "20px",
        transition: "0.3s"
    },

    card: {
        width: "500px",
        padding: "35px",
        borderRadius: "16px",
        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
        transition: "0.3s"
    },

    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        borderRadius: "8px",
        boxSizing: "border-box",
        fontSize: "15px",
        outline: "none"
    },

    textarea: {
        width: "100%",
        height: "150px",
        padding: "12px",
        borderRadius: "8px",
        resize: "none",
        boxSizing: "border-box",
        marginBottom: "15px",
        fontSize: "15px",
        outline: "none"
    },

    label: {
        display: "block",
        marginBottom: "8px",
        fontWeight: "bold"
    },

    button: {
        width: "100%",
        marginTop: "20px",
        padding: "13px",
        border: "none",
        borderRadius: "8px",
        background: "#4F46E5",
        color: "white",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s"
    }

};

export default AddGoal;