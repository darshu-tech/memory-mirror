import { useEffect, useState } from "react";
import api from "../services/api";
import { useTheme } from "../context/ThemeContext";

function Reflection() {

    const { darkMode } = useTheme();

    const [reflection, setReflection] = useState(null);

    const moodStats = reflection?.moodStatistics || {};

    const totalMoodEntries = Object.values(moodStats).reduce(
        (sum, count) => sum + count,
        0
    );

    useEffect(() => {
        loadReflection();
    }, []);

    const loadReflection = async () => {

        try {

            const response = await api.get(
                "/reflection/darshan@gmail.com"
            );

            setReflection(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load AI Reflection");

        }

    };

    if (!reflection) {

        return (

            <div
                style={{
                    ...styles.loading,
                    background: darkMode ? "#0F172A" : "#EEF2FF",
                    color: darkMode ? "#F8FAFC" : "#111827"
                }}
            >

                🤖 AI is analyzing your journals...

            </div>

        );

    }

    return (

        <div
            style={{
                ...styles.container,
                background: darkMode
                    ? "linear-gradient(135deg,#0F172A,#1E293B)"
                    : "#EEF2FF"
            }}
        >

            <div
                style={{
                    ...styles.card,
                    background: darkMode ? "#1E293B" : "#FFFFFF",
                    color: darkMode ? "#F8FAFC" : "#111827"
                }}
            >

                <h1 style={styles.title}>
                    🧠 AI Reflection Dashboard
                </h1>

                <p
                    style={{
                        ...styles.subtitle,
                        color: darkMode ? "#CBD5E1" : "#6B7280"
                    }}
                >
                    Personalized insights generated from your journal entries.
                </p>

                <div style={styles.statsGrid}>

                    <div
                        style={{
                            ...styles.statCard,
                            background: "#2563EB"
                        }}
                    >
                        <h3>📖 Journals</h3>
                        <h2>{reflection.totalJournals}</h2>
                    </div>

                    <div
                        style={{
                            ...styles.statCard,
                            background: "#10B981"
                        }}
                    >
                        <h3>✅ Completed</h3>
                        <h2>{reflection.completedGoals}</h2>
                    </div>

                    <div
                        style={{
                            ...styles.statCard,
                            background: "#F59E0B"
                        }}
                    >
                        <h3>🎯 Pending</h3>
                        <h2>{reflection.pendingGoals}</h2>
                    </div>

                    <div
                        style={{
                            ...styles.statCard,
                            background: "#8B5CF6"
                        }}
                    >
                        <h3>😊 Mood</h3>
                        <h2>{reflection.dominantMood}</h2>
                    </div>

                </div>

                <div
                    style={{
                        ...styles.aiCard,
                        background: darkMode ? "#1E40AF" : "#DBEAFE",
                        color: darkMode ? "white" : "#1E3A8A"
                    }}
                >
                    <h2>📖 Summary</h2>
                    <p>{reflection.summary}</p>
                </div>

                <div
                    style={{
                        ...styles.aiCard,
                        background: darkMode ? "#9A3412" : "#FED7AA",
                        color: darkMode ? "white" : "#7C2D12"
                    }}
                >
                    <h2>😊 Emotion Trend</h2>
                    <p>{reflection.emotionTrend}</p>
                </div>

                <div
                    style={{
                        ...styles.aiCard,
                        background: darkMode ? "#065F46" : "#D1FAE5",
                        color: darkMode ? "white" : "#064E3B"
                    }}
                >
                    <h2>💪 Strengths</h2>
                    <p>{reflection.strengths}</p>
                </div>

                <div
                    style={{
                        ...styles.aiCard,
                        background: darkMode ? "#5B21B6" : "#EDE9FE",
                        color: darkMode ? "white" : "#4C1D95"
                    }}
                >
                    <h2>💡 Suggestion</h2>
                    <p>{reflection.suggestion}</p>
                </div>

                <div
                    style={{
                        ...styles.aiCard,
                        background: darkMode ? "#991B1B" : "#FEE2E2",
                        color: darkMode ? "white" : "#7F1D1D"
                    }}
                >
                    <h2>🔥 Daily Motivation</h2>
                    <p>{reflection.motivation}</p>
                </div>

                <div
                    style={{
                        ...styles.aiCard,
                        background: darkMode ? "#374151" : "#F8FAFC",
                        color: darkMode ? "#F8FAFC" : "#111827"
                    }}
                >

                    <h2 style={{ marginBottom: "25px" }}>
                        📊 Mood Analytics
                    </h2>

                    {

                        Object.entries(moodStats).map(([mood, count]) => {

                            const percentage =
                                totalMoodEntries === 0
                                    ? 0
                                    : Math.round((count / totalMoodEntries) * 100);

                            return (

                                <div
                                    key={mood}
                                    style={{
                                        marginBottom: "22px"
                                    }}
                                >

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            marginBottom: "8px",
                                            fontWeight: "600"
                                        }}
                                    >

                                        <span>{mood}</span>

                                        <span>{percentage}%</span>

                                    </div>

                                    <div
                                        style={{
                                            width: "100%",
                                            height: "12px",
                                            background: darkMode
                                                ? "#1F2937"
                                                : "#E5E7EB",
                                            borderRadius: "50px",
                                            overflow: "hidden"
                                        }}
                                    >

                                        <div
                                            style={{
                                                width: `${percentage}%`,
                                                height: "100%",
                                                background:
                                                    "linear-gradient(90deg,#6366F1,#8B5CF6)",
                                                borderRadius: "50px",
                                                transition: "width 1s ease"
                                            }}
                                        />

                                    </div>

                                </div>

                            );

                        })

                    }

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

    loading: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "24px",
        fontWeight: "bold",
        transition: "0.4s",
        textAlign: "center"
    },

    card: {
        width: "100%",
        maxWidth: "1100px",
        borderRadius: "24px",
        padding: "40px",
        boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
        transition: "0.3s ease"
    },

    title: {
        textAlign: "center",
        fontSize: "36px",
        fontWeight: "700",
        marginBottom: "12px",
        letterSpacing: "1px"
    },

    subtitle: {
        textAlign: "center",
        fontSize: "17px",
        marginBottom: "35px",
        lineHeight: "1.6"
    },

    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
        gap: "20px",
        marginBottom: "35px"
    },

    statCard: {
        color: "white",
        padding: "25px",
        borderRadius: "18px",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
        transition: "all .3s ease"
    },

    aiCard: {
        borderRadius: "18px",
        padding: "25px",
        marginBottom: "24px",
        lineHeight: "1.8",
        boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
        transition: "all .3s ease"
    }

};

export default Reflection;