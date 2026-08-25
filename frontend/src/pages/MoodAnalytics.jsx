import { useEffect, useState } from "react";
import api from "../services/api";
import { useTheme } from "../context/ThemeContext";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

function MoodAnalytics() {

    const { darkMode } = useTheme();

    const [analytics, setAnalytics] = useState({});
    const [trend, setTrend] = useState([]);

    useEffect(() => {

        loadAnalytics();
        loadTrend();

    }, []);

    const loadAnalytics = async () => {

        try {

            const response = await api.get(
                "/journal/analytics/darshan@gmail.com"
            );

            setAnalytics(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load mood analytics");

        }

    };

    const loadTrend = async () => {

        try {

            const response = await api.get(
                "/journal/trend/darshan@gmail.com"
            );

            const moodValue = {

                "😀 Happy": 5,
                "😊 Happy": 5,
                "😌 Calm": 4,
                "😐 Neutral": 3,
                "😔 Sad": 2,
                "😢 Sad": 2,
                "😨 Sad": 2,
                "😡 Angry": 1,
                "🙂 Not Selected": 0,
                "Not Selected": 0

            };

            const formatted = response.data.map(item => ({

                date: item.date,

                value:
                    moodValue[item.mood] !== undefined
                        ? moodValue[item.mood]
                        : 0

            }));

            setTrend(formatted);

        } catch (error) {

            console.log(error);

        }

    };

    const chartData = Object.entries(analytics).map(
        ([mood, count]) => ({
            mood,
            count
        })
    );

    const COLORS = [
        "#4F46E5",
        "#10B981",
        "#F59E0B",
        "#EF4444",
        "#06B6D4",
        "#8B5CF6",
        "#EC4899",
        "#22C55E"
    ];

    return (

        <div
            style={{
                ...styles.container,
                background: darkMode ? "#111827" : "#EEF2FF",
                color: darkMode ? "white" : "#111827"
            }}
        >

            <h1
                style={{
                    ...styles.title,
                    color: darkMode ? "white" : "#1F2937"
                }}
            >
                😊 Mood Analytics Dashboard
            </h1>

            {

                chartData.length === 0 ?

                    <div
                        style={{
                            ...styles.card,
                            background: darkMode ? "#1F2937" : "white",
                            color: darkMode ? "white" : "#111827"
                        }}
                    >
                        <h2>No Journal Data Available</h2>
                    </div>

                    :

                    <>

                        <div style={styles.chartGrid}>

                            <div
                                style={{
                                    ...styles.chartCard,
                                    background: darkMode ? "#1F2937" : "white",
                                    color: darkMode ? "white" : "#111827"
                                }}
                            >

                                <h2>🥧 Mood Distribution</h2>

                                <ResponsiveContainer
                                    width="100%"
                                    height={350}
                                >

                                    <PieChart>

                                        <Pie
                                            data={chartData}
                                            dataKey="count"
                                            nameKey="mood"
                                            outerRadius={120}
                                            label
                                        >

                                            {

                                                chartData.map(
                                                    (entry, index) => (

                                                        <Cell
                                                            key={index}
                                                            fill={
                                                                COLORS[
                                                                index %
                                                                COLORS.length
                                                                    ]
                                                            }
                                                        />

                                                    )
                                                )

                                            }

                                        </Pie>

                                        <Tooltip />

                                        <Legend />

                                    </PieChart>

                                </ResponsiveContainer>

                            </div>

                            <div
                                style={{
                                    ...styles.chartCard,
                                    background: darkMode ? "#1F2937" : "white",
                                    color: darkMode ? "white" : "#111827"
                                }}
                            >

                                <h2>📈 Mood Trend</h2>

                                <ResponsiveContainer
                                    width="100%"
                                    height={350}
                                >

                                    <LineChart data={trend}>

                                        <CartesianGrid strokeDasharray="3 3" />

                                        <XAxis dataKey="date" />

                                        <YAxis domain={[0, 5]} />

                                        <Tooltip />

                                        <Line
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#4F46E5"
                                            strokeWidth={3}
                                        />

                                    </LineChart>

                                </ResponsiveContainer>

                            </div>

                        </div>
                        <div style={styles.grid}>

                            {

                                chartData.map((item, index) => (

                                    <div
                                        key={index}
                                        style={{
                                            ...styles.statCard,
                                            background: darkMode
                                                ? "#1F2937"
                                                : "white",
                                            color: darkMode
                                                ? "white"
                                                : "#111827"
                                        }}
                                    >

                                        <h3>{item.mood}</h3>

                                        <h1
                                            style={{
                                                color:
                                                    COLORS[
                                                    index %
                                                    COLORS.length
                                                        ]
                                            }}
                                        >
                                            {item.count}
                                        </h1>

                                    </div>

                                ))

                            }

                        </div>

                    </>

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

    title: {
        textAlign: "center",
        marginBottom: "35px"
    },

    chartGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(450px, 1fr))",
        gap: "25px",
        marginBottom: "35px"
    },

    chartCard: {
        borderRadius: "15px",
        padding: "25px",
        boxShadow:
            "0 5px 15px rgba(0,0,0,.15)",
        transition: "0.3s"
    },

    grid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(180px,1fr))",
        gap: "20px"
    },

    statCard: {
        padding: "25px",
        borderRadius: "15px",
        textAlign: "center",
        boxShadow:
            "0 5px 15px rgba(0,0,0,.15)",
        transition: "0.3s"
    },

    card: {
        padding: "35px",
        borderRadius: "15px",
        textAlign: "center",
        boxShadow:
            "0 5px 15px rgba(0,0,0,.15)",
        transition: "0.3s"
    }

};

export default MoodAnalytics;