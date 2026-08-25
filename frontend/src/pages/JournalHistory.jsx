import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useTheme } from "../context/ThemeContext";

function JournalHistory() {

    const navigate = useNavigate();

    const { darkMode } = useTheme();

    const [journals, setJournals] = useState([]);
    const [search, setSearch] = useState("");

    // Format Date
    const formatDate = (date) => {

        return new Date(date).toLocaleDateString("en-GB", {

            day: "2-digit",
            month: "short",
            year: "numeric"

        });

    };

    // Format Time
    const formatTime = (date) => {

        return new Date(date).toLocaleTimeString("en-US", {

            hour: "2-digit",
            minute: "2-digit"

        });

    };

    useEffect(() => {

        loadJournals();

    }, []);

    const loadJournals = async () => {

        try {

            const response = await api.get(
                "/journal/darshan@gmail.com"
            );

            setJournals(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load journals");

        }

    };

    const deleteJournal = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this journal?"
        );

        if (!confirmDelete)
            return;

        try {

            await api.delete(`/journal/${id}`);

            setJournals(

                journals.filter(

                    journal => journal.id !== id

                )

            );

            alert(
                "Journal Deleted Successfully"
            );

        }

        catch (error) {

            console.log(error);

            alert(
                "Failed to delete journal"
            );

        }

    };

    const filteredJournals = journals.filter(

        journal =>

            journal.title
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            journal.content
                .toLowerCase()
                .includes(search.toLowerCase())

    );

    return (

        <div
            style={{
                ...styles.container,
                background:
                    darkMode
                        ? "#111827"
                        : "#F5F7FF",
                color:
                    darkMode
                        ? "white"
                        : "#111827"
            }}
        >

            <h1>📖 My Journals</h1>

            <input

                type="text"

                placeholder="🔍 Search Journals..."

                value={search}

                onChange={(e) =>
                    setSearch(e.target.value)
                }

                style={{
                    ...styles.search,
                    background:
                        darkMode
                            ? "#374151"
                            : "white",
                    color:
                        darkMode
                            ? "white"
                            : "#111827",
                    border:
                        darkMode
                            ? "1px solid #4B5563"
                            : "1px solid #ccc"
                }}

            />

            {

                filteredJournals.length === 0

                    ?

                    <p>No journals found.</p>

                    :

                    filteredJournals.map((journal) => (

                        <div

                            key={journal.id}

                            style={{
                                ...styles.card,
                                background:
                                    darkMode
                                        ? "#1F2937"
                                        : "white",
                                color:
                                    darkMode
                                        ? "white"
                                        : "#111827"
                            }}

                        >

                            <h2>{journal.title}</h2>

                            <p style={styles.mood}>

                                {

                                    journal.mood ||

                                    "🙂 Not Selected"

                                }

                            </p>

                            <p style={styles.date}>

                                📅 {formatDate(journal.createdAt)}

                            </p>

                            <p style={styles.time}>

                                🕒 {formatTime(journal.createdAt)}

                            </p>

                            <p>

                                {journal.content}

                            </p>

                            <div style={styles.buttonContainer}>

                                <button

                                    style={styles.editButton}

                                    onClick={() =>
                                        navigate(
                                            `/edit-journal/${journal.id}`
                                        )
                                    }

                                >

                                    ✏ Edit

                                </button>

                                <button

                                    style={styles.deleteButton}

                                    onClick={() =>
                                        deleteJournal(journal.id)
                                    }

                                >

                                    🗑 Delete

                                </button>

                            </div>

                        </div>

                    ))

            }

        </div>

    );

}
const styles = {

    container: {
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial",
        transition: "0.3s"
    },

    search: {
        width: "100%",
        padding: "14px",
        margin: "25px 0",
        borderRadius: "10px",
        border: "1px solid #D1D5DB",
        fontSize: "16px",
        boxSizing: "border-box",
        outline: "none",
        transition: "0.3s"
    },

    card: {
        padding: "25px",
        borderRadius: "15px",
        marginBottom: "20px",
        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
        transition: "0.3s"
    },

    mood: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#4F46E5",
        marginTop: "12px",
        marginBottom: "10px"
    },

    date: {
        color: "#9CA3AF",
        marginTop: "8px",
        marginBottom: "3px",
        fontSize: "14px"
    },

    time: {
        color: "#9CA3AF",
        marginBottom: "15px",
        fontSize: "14px"
    },

    buttonContainer: {
        display: "flex",
        gap: "15px",
        marginTop: "20px",
        flexWrap: "wrap"
    },

    editButton: {
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        background: "#4F46E5",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s"
    },

    deleteButton: {
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        background: "#EF4444",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s"
    }

};

export default JournalHistory;