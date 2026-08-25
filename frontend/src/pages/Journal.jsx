import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useTheme } from "../context/ThemeContext";

function Journal() {

    const navigate = useNavigate();

    const { darkMode } = useTheme();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [mood, setMood] = useState("😊 Happy");

    const saveJournal = async () => {

        try {

            await api.post("/journal", {

                userEmail: "darshan@gmail.com",
                title,
                content,
                mood

            });

            alert("Journal Saved Successfully");

            setTitle("");
            setContent("");
            setMood("😊 Happy");

            navigate("/journal-history");

        }

        catch (error) {

            console.log(error);

            alert("Failed to Save Journal");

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

                <h1>📝 New Journal</h1>

                <input
                    type="text"
                    placeholder="Journal Title"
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
                    placeholder="Write your memories..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    style={{
                        ...styles.textarea,
                        background: darkMode ? "#374151" : "white",
                        color: darkMode ? "white" : "#111827",
                        border: darkMode
                            ? "1px solid #4B5563"
                            : "1px solid gray"
                    }}
                />

                <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    style={{
                        ...styles.select,
                        background: darkMode ? "#374151" : "white",
                        color: darkMode ? "white" : "#111827",
                        border: darkMode
                            ? "1px solid #4B5563"
                            : "1px solid gray"
                    }}
                >
                    <option>😊 Happy</option>
                    <option>😐 Neutral</option>
                    <option>😢 Sad</option>
                    <option>😡 Angry</option>
                    <option>😴 Tired</option>
                </select>

                <button
                    style={styles.button}
                    onClick={saveJournal}
                >
                    Save Journal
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
        padding: "20px"
    },

    card: {
        width: "500px",
        padding: "35px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
        transition: "0.3s"
    },

    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        borderRadius: "8px",
        boxSizing: "border-box",
        fontSize: "15px"
    },

    textarea: {
        width: "100%",
        height: "180px",
        padding: "12px",
        borderRadius: "8px",
        resize: "none",
        boxSizing: "border-box",
        fontSize: "15px"
    },

    select: {
        width: "100%",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "8px",
        fontSize: "16px",
        boxSizing: "border-box"
    },

    button: {
        width: "100%",
        marginTop: "20px",
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        background: "#4F46E5",
        color: "white",
        fontSize: "16px",
        cursor: "pointer",
        fontWeight: "bold"
    }

};

export default Journal;