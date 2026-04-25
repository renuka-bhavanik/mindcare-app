import { useState } from "react";

export default function App() {
  const [mood, setMood] = useState("");
const [response, setResponse] = useState("");
  const handleAnalyze = () => {
    if (mood === "happy") {
      setResponse("😊 Great! Keep doing what makes you happy.");
    } else if (mood === "neutral") {
      setResponse("😐 Take a short break, listen to music, or go for a walk.");
    } else if (mood === "stressed") {
      setResponse("😞 Try deep breathing. Step away for 5 minutes.");
    } else {
      setResponse("Please select your mood.");
    }
  };

 return (
  <div style={{
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #eef2ff, #fce7f3)"
  }}>
    
    <div style={{
      background: "white",
      padding: "40px",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      textAlign: "center",
      width: "350px"
    }}>

      <h1 style={{ marginBottom: "10px" }}>🧠 MindCare</h1>
   <p style={{ color: "#666", marginBottom: "20px" }}>
        Track your mood & get wellness tips
      </p>

      <select
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          marginBottom: "15px"
        }}
      >
        <option value="">Select Mood</option>
          
<option value="happy">😊 Happy</option>
<option value="neutral">😐 Neutral</option>
<option value="stressed">😫 Stressed</option>
      </select>

      <button
        onClick={handleAnalyze}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          background: "#6366f1",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        Get Suggestion
      </button>

      {response && (
        <div style={{
          marginTop: "20px",
          padding: "10px",
          background: "#f9fafb",
          borderRadius: "8px"
        }}>
          {response}
        </div>
      )}

    </div>
  </div>
);
}