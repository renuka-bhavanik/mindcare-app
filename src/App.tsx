import { useState } from "react";
import { GoogleGenAI } from "@google/genai";

// ✅ Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export default function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const prompt = `
You are a cricket analytics AI.

User Query: ${input}

Give output in this format:

1. Required Run Rate
2. Win Probability (%)
3. Key Strategy (2-3 bullet points)
4. Risk Level (Low/Medium/High)

Keep it short and professional.
`;

      // ✅ Correct model
  const result = await ai.models.generateContent({
  model: "gemini-2.0-flash",
  contents: prompt,
});

const text = result.text || "No response received";

      setResponse(text);
    } catch (err) {
      console.error(err);
      setResponse("Error fetching response");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🏏 Cricket AI Assistant</h1>

      <input
        style={{ width: "300px", padding: "10px" }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter match situation..."
      />

      <br /><br />

      <button onClick={handleSubmit}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      <div style={{ marginTop: 20, whiteSpace: "pre-line" }}>
        {response}
      </div>
    </div>
  );
}