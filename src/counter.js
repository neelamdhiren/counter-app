import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [message, setMessage] = useState("");

  const increment = (value) => {
    const newCount = count + value;
    setCount(newCount);

    if (newCount === 10) {
      setMessage("You reached 10 🎯");
    } else {
      setMessage("");
    }
  };

  const decrement = (value) => {
    if (count - value >= 0) {
      setCount(count - value);
    }
  };

  const reset = () => {
    setCount(0);
    setStep(1);
    setMessage("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#1a1a1a" : "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, sans-serif",
        transition: "0.3s",
      }}
    >
      <div
        style={{
          background: darkMode ? "#262626" : "#ffffff",
          color: darkMode ? "#f0f0f0" : "#333",
          padding: "30px 40px",
          borderRadius: "16px",
          width: "340px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "10px" }}>Counter</h1>

        <h2
          style={{
            textAlign: "center",
            fontSize: "48px",
            margin: "20px 0",
            fontWeight: "500",
          }}
        >
          {count}
        </h2>

        <p style={{ textAlign: "center", opacity: 0.7 }}>Step: {step}</p>

        {/* Controls */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <button onClick={() => increment(step)}>+</button>
          <button onClick={() => decrement(step)}>-</button>
        </div>

        {/* Step options */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "15px",
          }}
        >
          <button onClick={() => setStep(1)}>Step 1</button>
          <button onClick={() => setStep(5)}>Step 5</button>
        </div>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "20px",
          }}
        >
          <button onClick={reset}>Reset</button>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {message && (
          <p
            style={{
              textAlign: "center",
              marginTop: "20px",
              fontSize: "14px",
              opacity: 0.8,
            }}
          >
            {message}
          </p>
        )}
      </div>

      <style>{`
        button {
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          background: transparent;
          cursor: pointer;
          transition: 0.2s;
          font-size: 14px;
        }

        button:hover {
          background: rgba(0,0,0,0.05);
        }
      `}</style>
    </div>
  );
}

export default Counter;
