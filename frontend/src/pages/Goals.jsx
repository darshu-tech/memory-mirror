import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Goals() {

    const navigate = useNavigate();

    const { darkMode } = useTheme();

    const [goals, setGoals] = useState([]);
    const [search, setSearch] = useState("");

    // ===========================
    // Notification Permission
    // ===========================

    const requestNotificationPermission = async () => {

        if (!("Notification" in window))
            return;

        if (Notification.permission === "default") {

            await Notification.requestPermission();

        }

    };

    // ===========================
    // Goal Notifications
    // ===========================

    const checkGoalNotifications = (goalList) => {

        if (Notification.permission !== "granted")
            return;

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        goalList.forEach((goal) => {

            if (!goal.dueDate || goal.completed)
                return;

            const due = new Date(goal.dueDate);

            due.setHours(0, 0, 0, 0);

            const diff = Math.ceil(

                (due - today) /

                (1000 * 60 * 60 * 24)

            );

            // ===================
            // Due Today
            // ===================

            if (diff === 0) {

                const key =
                    `goal-${goal.id}-${new Date().toDateString()}-${diff}`;

                if (!localStorage.getItem(key)) {

                    new Notification(
                        "🔴 Goal Due Today",
                        {
                            body:
                                `"${goal.title}" is due today.`
                        }
                    );

                    localStorage.setItem(
                        key,
                        "shown"
                    );

                }

            }

                // ===================
                // Due Tomorrow
            // ===================

            else if (diff === 1) {

                const key =
                    `goal-${goal.id}-${new Date().toDateString()}-${diff}`;

                if (!localStorage.getItem(key)) {

                    new Notification(
                        "🟠 Goal Due Tomorrow",
                        {
                            body:
                                `"${goal.title}" is due tomorrow.`
                        }
                    );

                    localStorage.setItem(
                        key,
                        "shown"
                    );

                }

            }

                // ===================
                // Overdue
            // ===================

            else if (diff < 0) {

                const key =
                    `goal-${goal.id}-${new Date().toDateString()}-${diff}`;

                if (!localStorage.getItem(key)) {

                    new Notification(
                        "⚠️ Goal Overdue",
                        {
                            body:
                                `"${goal.title}" is overdue.`
                        }
                    );

                    localStorage.setItem(
                        key,
                        "shown"
                    );

                }

            }

        });

    };

    useEffect(() => {

        requestNotificationPermission();

        loadGoals();

    }, []);

    // ===========================
    // Load Goals
    // ===========================

    const loadGoals = async () => {

        try {

            const response =
                await api.get(
                    "/goals/darshan@gmail.com"
                );

            setGoals(response.data);

            checkGoalNotifications(
                response.data
            );

        }

        catch (error) {

            console.log(error);

            alert("Unable to load goals");

        }

    };

    // ===========================
    // Delete Goal
    // ===========================

    const deleteGoal = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this goal?"
            );

        if (!confirmDelete)
            return;

        try {

            await api.delete(
                `/goals/${id}`
            );

            setGoals(

                goals.filter(

                    goal => goal.id !== id

                )

            );

            alert(
                "Goal Deleted Successfully"
            );

        }

        catch (error) {

            console.log(error);

            alert(
                "Failed to delete goal"
            );

        }

    };

    // ===========================
    // Complete Goal
    // ===========================

    const markCompleted = async (id) => {

        try {

            await api.put(
                `/goals/complete/${id}`
            );

            loadGoals();

        }

        catch (error) {

            console.log(error);

            alert(
                "Unable to update goal"
            );

        }

    };

    // ===========================
    // Search
    // ===========================

    const filteredGoals =
        goals.filter((goal) =>

            goal.title
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            goal.description
                .toLowerCase()
                .includes(search.toLowerCase())

        );

    // ===========================
    // Progress
    // ===========================

    const completedGoals =
        goals.filter(
            goal => goal.completed
        ).length;

    const pendingGoals =
        goals.filter(
            goal => !goal.completed
        ).length;

    const progress =
        goals.length

            ?

            Math.round(

                (completedGoals /
                    goals.length)

                * 100

            )

            : 0;

    // ===========================
    // Format Date
    // ===========================

    const formatDueDate = (date) => {

        if (!date)
            return "Not Set";

        return new Date(date)
            .toLocaleDateString(
                "en-GB",
                {

                    day: "2-digit",

                    month: "short",

                    year: "numeric"

                }

            );

    };

    // ===========================
    // Reminder Badge
    // ===========================

    const getDueStatus = (goal) => {

        if (!goal.dueDate || goal.completed)

            return {

                text: "",

                type: ""

            };

        const today = new Date();

        today.setHours(
            0,
            0,
            0,
            0
        );

        const due =
            new Date(goal.dueDate);

        due.setHours(
            0,
            0,
            0,
            0
        );

        const diff = Math.ceil(

            (due - today)

            /

            (1000 * 60 * 60 * 24)

        );

        if (diff > 1)

            return {

                text:
                    `🟢 ${diff} Days Left`,

                type:
                    "daysLeft"

            };

        if (diff === 1)

            return {

                text:
                    "🟠 Due Tomorrow",

                type:
                    "tomorrow"

            };

        if (diff === 0)

            return {

                text:
                    "🔴 Due Today",

                type:
                    "today"

            };

        return {

            text:
                `⚠️ Overdue by ${Math.abs(diff)} Day${Math.abs(diff) > 1 ? "s" : ""}`,

            type:
                "overdue"

        };

    };
    return (

        <div
            style={{
                ...styles.container,
                background: darkMode ? "#111827" : "#EEF2FF",
                color: darkMode ? "white" : "#111827"
            }}
        >

            <div style={styles.header}>

                <h1>🎯 My Goals</h1>

                <button
                    style={styles.addButton}
                    onClick={() => navigate("/add-goal")}
                >
                    + Add Goal
                </button>

            </div>

            {/* Progress */}

            <div
                style={{
                    ...styles.progressCard,
                    background: darkMode ? "#1F2937" : "white",
                    color: darkMode ? "white" : "#111827"
                }}
            >

                <h2>📈 Goal Progress</h2>

                <p>✅ Completed : {completedGoals}</p>

                <p>🟠 Pending : {pendingGoals}</p>

                <div style={styles.progressBar}>

                    <div
                        style={{
                            ...styles.progressFill,
                            width: `${progress}%`
                        }}
                    />

                </div>

                <h3>{progress}% Completed</h3>

            </div>

            {/* Search */}

            <input
                type="text"
                placeholder="🔍 Search Goals..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                style={{
                    ...styles.search,
                    background: darkMode ? "#374151" : "white",
                    color: darkMode ? "white" : "#111827",
                    border: darkMode
                        ? "1px solid #4B5563"
                        : "1px solid #ccc"
                }}
            />

            {

                filteredGoals.length === 0 ?

                    <h3>No Goals Found.</h3>

                    :

                    filteredGoals.map((goal) => {

                        const dueStatus =
                            getDueStatus(goal);

                        return (

                            <div
                                key={goal.id}
                                style={{
                                    ...styles.card,
                                    background: darkMode ? "#1F2937" : "white",
                                    color: darkMode ? "white" : "#111827"
                                }}
                            >

                                <div style={styles.cardHeader}>

                                    <div>

                                        <h2>
                                            {goal.title}
                                        </h2>

                                        <p>
                                            {goal.description}
                                        </p>

                                    </div>

                                    {

                                        goal.completed ?

                                            <span
                                                style={styles.completedBadge}
                                            >
                                            ✅ Completed
                                        </span>

                                            :

                                            <span
                                                style={styles.pendingBadge}
                                            >
                                            🟠 Pending
                                        </span>

                                    }

                                </div>

                                <hr style={styles.divider} />

                                <p
                                    style={{
                                        ...styles.dueDate,
                                        color: darkMode ? "#D1D5DB" : "#555"
                                    }}
                                >

                                    📅 Due :

                                    {" "}

                                    {formatDueDate(
                                        goal.dueDate
                                    )}

                                </p>

                                {

                                    dueStatus.text && (

                                        <div
                                            style={{
                                                ...styles.reminder,

                                                ...(dueStatus.type === "daysLeft"

                                                    ?

                                                    styles.daysLeft

                                                    :

                                                    dueStatus.type === "tomorrow"

                                                        ?

                                                        styles.tomorrow

                                                        :

                                                        dueStatus.type === "today"

                                                            ?

                                                            styles.today

                                                            :

                                                            styles.overdue)

                                            }}
                                        >

                                            {dueStatus.text}

                                        </div>

                                    )

                                }

                                <div
                                    style={styles.buttonContainer}
                                >

                                    <button
                                        style={styles.editButton}
                                        onClick={() =>
                                            navigate(
                                                `/edit-goal/${goal.id}`
                                            )
                                        }
                                    >
                                        ✏ Edit
                                    </button>

                                    {

                                        !goal.completed &&

                                        <button
                                            style={styles.completeButton}
                                            onClick={() =>
                                                markCompleted(
                                                    goal.id
                                                )
                                            }
                                        >
                                            ✅ Complete
                                        </button>

                                    }

                                    <button
                                        style={styles.deleteButton}
                                        onClick={() =>
                                            deleteGoal(
                                                goal.id
                                            )
                                        }
                                    >
                                        🗑 Delete
                                    </button>

                                </div>

                            </div>

                        );

                    })

            }

        </div>

    );

}
const styles = {

    container: {
        padding: "40px",
        background: "#EEF2FF",
        minHeight: "100vh",
        fontFamily: "Arial"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
    },

    progressCard: {
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        marginBottom: "30px",
        boxShadow: "0 6px 18px rgba(0,0,0,.12)"
    },

    progressBar: {
        width: "100%",
        height: "18px",
        background: "#E5E7EB",
        borderRadius: "20px",
        marginTop: "15px",
        overflow: "hidden"
    },

    progressFill: {
        height: "100%",
        background: "linear-gradient(90deg,#10B981,#22C55E)",
        borderRadius: "20px",
        transition: "0.4s"
    },

    search: {
        width: "100%",
        padding: "14px",
        marginBottom: "25px",
        borderRadius: "10px",
        border: "1px solid #D1D5DB",
        fontSize: "16px",
        boxSizing: "border-box",
        outline: "none"
    },

    addButton: {
        padding: "12px 22px",
        background: "#4F46E5",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "15px"
    },

    card: {
        background: "white",
        padding: "25px",
        marginBottom: "22px",
        borderRadius: "15px",
        boxShadow: "0 6px 18px rgba(0,0,0,.12)",
        transition: "0.3s"
    },

    cardHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: "15px"
    },

    divider: {
        border: "none",
        borderTop: "1px solid #E5E7EB",
        margin: "18px 0"
    },

    dueDate: {
        color: "#4B5563",
        fontSize: "15px",
        marginBottom: "12px"
    },

    reminder: {
        display: "inline-block",
        padding: "8px 14px",
        borderRadius: "20px",
        fontWeight: "bold",
        fontSize: "14px",
        marginBottom: "15px"
    },

    daysLeft: {
        background: "#DCFCE7",
        color: "#166534"
    },

    tomorrow: {
        background: "#FEF3C7",
        color: "#92400E"
    },

    today: {
        background: "#FECACA",
        color: "#991B1B"
    },

    overdue: {
        background: "#FEE2E2",
        color: "#B91C1C"
    },

    completedBadge: {
        background: "#DCFCE7",
        color: "#166534",
        padding: "8px 14px",
        borderRadius: "20px",
        fontWeight: "bold",
        fontSize: "13px",
        whiteSpace: "nowrap"
    },

    pendingBadge: {
        background: "#FEF3C7",
        color: "#92400E",
        padding: "8px 14px",
        borderRadius: "20px",
        fontWeight: "bold",
        fontSize: "13px",
        whiteSpace: "nowrap"
    },

    buttonContainer: {
        display: "flex",
        gap: "15px",
        marginTop: "20px",
        flexWrap: "wrap"
    },

    editButton: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        background: "#4F46E5",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold"
    },

    completeButton: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        background: "#10B981",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold"
    },

    deleteButton: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        background: "#EF4444",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold"
    }

};

export default Goals;
