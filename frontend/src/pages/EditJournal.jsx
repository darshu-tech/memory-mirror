import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditJournal() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {

        loadJournal();

    }, []);

    const loadJournal = async () => {

        try {

            const response = await api.get(`/journal/id/${id}`);

            setTitle(response.data.title);
            setContent(response.data.content);

        } catch (error) {

            console.log(error);
            alert("Unable to load journal");

        }

    };

    const updateJournal = async () => {

        try {

            await api.put(`/journal/${id}`, {

                title,
                content

            });

            alert("Journal Updated Successfully");

            navigate("/journal-history");

        } catch (error) {

            console.log(error);
            alert("Update Failed");

        }

    };

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1>✏ Edit Journal</h1>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={styles.input}
                />

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    style={styles.textarea}
                />

                <button
                    style={styles.button}
                    onClick={updateJournal}
                >
                    Update Journal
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
        background: "#EEF2FF"
    },

    card: {
        width: "500px",
        background: "white",
        padding: "35px",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,.15)"
    },

    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        borderRadius: "8px",
        border: "1px solid gray",
        boxSizing: "border-box"
    },

    textarea: {
        width: "100%",
        height: "180px",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid gray",
        resize: "none",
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
        cursor: "pointer"
    }

};

export default EditJournal;