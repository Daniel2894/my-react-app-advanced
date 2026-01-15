import { createContext, useContext, useState } from "react";
import "./App.css";
import Counter from "./components/Counter/Counter";
import CounterWithCustomHook from "./components/CounterWithCustomHook/CounterWithCustomHook";
import CounterWithReactMemo from "./components/CounterWithReactMemo/CounterWithReactMemo";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === "light" ? "#FFF" : "#333",
        color: theme === "light" ? "#000" : "#FFF",
      }}
    >
      Change Theme
    </button>
  );
}

function App() {
  return (
    <>
      <hr></hr>
      <h2>useContext: </h2>
      <ThemeProvider>
        <ThemeButton />
      </ThemeProvider>
      <hr></hr>
      <h2>useReducer: </h2>
      <Counter />
      <hr></hr>
      <h2>Custom Hook: </h2>
      <CounterWithCustomHook />
      <hr></hr>
      <h2>React Memo: </h2>
      <CounterWithReactMemo />
    </>
  );
}

export default App;
