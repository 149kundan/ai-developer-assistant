import { useState } from "react";

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");

  const reviewCode = async () => {
    const response = await fetch("http://localhost:5000/review", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    });

    const data = await response.json();
    setReview(data.review);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>AI Code Reviewer</h1>

      <textarea
        rows="10"
        cols="60"
        placeholder="Paste your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <br />
      <br />

      <button onClick={reviewCode}>
        Review Code
      </button>

      <h2>Review</h2>

      <pre>{review}</pre>
    </div>
  );
}

export default App;