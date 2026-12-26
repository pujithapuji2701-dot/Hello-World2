
import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  function showMessage() {
    alert("Hello ---👋");
  }

  return (
    <>
      <h1>Hello World Vite App</h1>

      <button onClick={showMessage}>
        Hello World
      </button>
    </>
  );
}

export default App;
