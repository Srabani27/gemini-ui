"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const askGemini = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResponse("");

    const res = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: input }),
    });

    const data = await res.json();
    setResponse(data.reply);
    setLoading(false);
  };

  return (
    <main style={styles.container}>
      <h2>Gemini 2.0 Flash</h2>

      <textarea
        placeholder="Ask something..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={styles.input}
      />

      <button onClick={askGemini} style={styles.button}>
        {loading ? "Loading..." : "Ask Gemini"}
      </button>

      {response && <div style={styles.response}>{response}</div>}
    </main>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "60px auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial",
  },
  input: {
    width: "100%",
    height: "100px",
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    marginTop: "12px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
  response: {
    marginTop: "20px",
    padding: "15px",
    background: "#f4f4f4",
    borderRadius: "5px",
    textAlign: "left",
  },
};
