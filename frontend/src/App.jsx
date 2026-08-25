import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Journal from "./pages/Journal";
import JournalHistory from "./pages/JournalHistory";
import EditJournal from "./pages/EditJournal";
import MoodAnalytics from "./pages/MoodAnalytics";
import Goals from "./pages/Goals";
import AddGoal from "./pages/AddGoal";
import EditGoal from "./pages/EditGoal";
import Reflection from "./pages/Reflection";
import JournalCalendar from "./pages/JournalCalendar";
import Profile from "./pages/Profile";

function App() {

    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("darkMode") === "true"
    );

    useEffect(() => {

        localStorage.setItem(
            "darkMode",
            darkMode
        );

        document.body.style.background =
            darkMode
                ? "#111827"
                : "#EEF2FF";

        document.body.style.transition =
            "0.3s";

    }, [darkMode]);

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <Dashboard
                            darkMode={darkMode}
                            setDarkMode={setDarkMode}
                        />
                    }
                />

                <Route
                    path="/journal"
                    element={<Journal />}
                />

                <Route
                    path="/journal-history"
                    element={<JournalHistory />}
                />

                <Route
                    path="/edit-journal/:id"
                    element={<EditJournal />}
                />

                <Route
                    path="/mood-analytics"
                    element={<MoodAnalytics />}
                />

                <Route
                    path="/goals"
                    element={<Goals />}
                />

                <Route
                    path="/add-goal"
                    element={<AddGoal />}
                />

                <Route
                    path="/edit-goal/:id"
                    element={<EditGoal />}
                />

                <Route
                    path="/reflection"
                    element={<Reflection />}
                />

                <Route
                    path="/journal-calendar"
                    element={<JournalCalendar />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;