import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {

    const [darkMode, setDarkMode] = useState(false);

    // Load saved theme
    useEffect(() => {

        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark") {
            setDarkMode(true);
        }

    }, []);

    // Apply theme to body + save it
    useEffect(() => {

        if (darkMode) {

            document.body.classList.add("dark");

        } else {

            document.body.classList.remove("dark");

        }

        localStorage.setItem(
            "theme",
            darkMode ? "dark" : "light"
        );

    }, [darkMode]);

    const toggleTheme = () => {

        setDarkMode(prev => !prev);

    };

    return (

        <ThemeContext.Provider
            value={{
                darkMode,
                toggleTheme
            }}
        >
            {children}
        </ThemeContext.Provider>

    );

}

export function useTheme() {

    return useContext(ThemeContext);

}