import { useState } from "react";

function GeminiChat() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async () => {
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      setAnswer("");
      setError("");

      const response = await fetch("http://localhost:5000/api/ai/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: prompt,
        }),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        throw new Error(
          `Server returned non-JSON (${response.status}): ${text.slice(0, 100)}`
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setAnswer(data.answer);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Hospital AI Assistant</h2>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask hospital assistant anything..."
      />

      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Generating..." : "Ask Assistant"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {loading && <p>Assistant is thinking...</p>}

      {answer && (
        <div>
          <h3>Assistant Response</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default GeminiChat;

/*

import { useState } from "react";

function GeminiChat() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    const res = await fetch("http://localhost:5000/api/ai/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();
    setAnswer(data.answer);
  };

  return (
    <div>
      <h2>Gemini AI</h2>

      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your question"
      />

      <button onClick={handleAsk}>Ask</button>

      <h3>Answer:</h3>
      <p>{answer}</p>
    </div>
  );
}

export default GeminiChat;

*/