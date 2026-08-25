import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import api from "../services/api";
import { useTheme } from "../context/ThemeContext";

function JournalCalendar() {

    const { darkMode } = useTheme();

    const [journals, setJournals] = useState([]);
    const [selectedDate, setSelectedDate] = useState(new Date());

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

    const hasJournal = (date) => {

        return journals.some((journal) => {

            const journalDate =
                new Date(journal.createdAt);

            return (

                journalDate.getFullYear() === date.getFullYear()

                &&

                journalDate.getMonth() === date.getMonth()

                &&

                journalDate.getDate() === date.getDate()

            );

        });

    };

    const journalsForSelectedDate = journals.filter((journal) => {

        const journalDate =
            new Date(journal.createdAt);

        return (

            journalDate.getFullYear() === selectedDate.getFullYear()

            &&

            journalDate.getMonth() === selectedDate.getMonth()

            &&

            journalDate.getDate() === selectedDate.getDate()

        );

    });

    return (

        <div
            style={{
                ...styles.container,
                background: darkMode ? "#111827" : "#EEF2FF",
                color: darkMode ? "white" : "#111827"
            }}
        >

            <h1>📅 Journal Calendar</h1>

            <Calendar

                value={selectedDate}

                onChange={setSelectedDate}

                className={
                    darkMode
                        ? "dark-calendar"
                        : ""
                }

                tileContent={({ date, view }) =>

                    view === "month"

                    &&

                    hasJournal(date)

                        ?

                        <div style={styles.dot}></div>

                        :

                        null

                }

            />

            <div style={styles.list}>

                <h2>

                    Journals for

                    {" "}

                    {selectedDate.toLocaleDateString("en-GB")}

                </h2>

                {

                    journalsForSelectedDate.length === 0

                        ?

                        <p>No journals found.</p>

                        :

                        journalsForSelectedDate.map((journal) => (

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

                                <h3>

                                    {journal.title}

                                </h3>

                                <p>

                                    {journal.content}

                                </p>

                                <p>

                                    😊 {journal.mood || "Not Selected"}

                                </p>

                            </div>

                        ))

                }

            </div>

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

    dot: {
        width: "8px",
        height: "8px",
        borderRadius: "50%",
        background: "#4F46E5",
        margin: "0 auto",
        marginTop: "2px"
    },

    list: {
        marginTop: "40px"
    },

    card: {
        padding: "20px",
        marginTop: "20px",
        borderRadius: "12px",
        boxShadow: "0 5px 15px rgba(0,0,0,.15)"
    }

};

export default JournalCalendar;