
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [results, setResults] = useState([]);
  const [historySearch, setHistorySearch] = useState("");
  const [scoreFilter, setScoreFilter] = useState("all");
  const [status, setStatus] = useState("");
  const [score, setScore] = useState(null);
const [history, setHistory] = useState(() => {
  const savedHistory = localStorage.getItem("reviewHistory");
  return savedHistory ? JSON.parse(savedHistory) : [];
});

useEffect(() => {
  localStorage.setItem("reviewHistory", JSON.stringify(history));
}, [history]);
 async function handleReview() {
  if (!code.trim()) {
    setResults(["Please paste some code first!"]);
    setStatus("error");
    return;
  }

  try {
    setStatus("");

    const response = await fetch("https://codereview-ai-oahk.onrender.com/review", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: code,
        language: language,
      }),
    });

    const data = await response.json();

    setResults(data.issues);
    setStatus(data.status);
    setScore(data.score);
    setHistory((previousHistory) => [
  {
    language: language,
    code: code,
    score: data.score,
    date: new Date().toLocaleString(),
    issues: data.issues
  },
  ...previousHistory
]);
  } catch (error) {
    console.error("Backend error:", error);
    setResults(["Could not connect to the backend."]);
    setStatus("error");
  }
}
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          CodeReview <span>AI</span>
        </div>

       <p
  className={activeTab === "Dashboard" ? "active" : ""}
  onClick={() => setActiveTab("Dashboard")}
>
  Dashboard
</p>

<p
  className={activeTab === "Code Review" ? "active" : ""}
  onClick={() => setActiveTab("Code Review")}
>
  Code Review
</p>

<p
  className={activeTab === "Review History" ? "active" : ""}
  onClick={() => setActiveTab("Review History")}
>
  Review History
</p>

<p
  className={activeTab === "Settings" ? "active" : ""}
  onClick={() => setActiveTab("Settings")}
>
  Settings
</p>
      </aside>

      <main className="main">
        <h1>Welcome to CodeReview AI</h1>

        <p className="subtitle">
          Find bugs, improve your code and become a better developer.
        </p>
        {activeTab === "Dashboard" && (
  <>
    <div className="stats-container">
  <div className="stat-card">
    <h3>Total Reviews</h3>
    <p>{history.length}</p>
  </div>

  <div className="stat-card">
    <h3>Average Score</h3>
    <p>
      {history.length > 0
        ? Math.round(
            history.reduce((total, item) => total + item.score, 0) /
            history.length
          )
        : 0}
      /100
    </p>
  </div>

  <div className="stat-card">
    <h3>Issues Found</h3>
    <p>
      {history.reduce(
        (total, item) =>
          total +
          (item.issues[0] === "No basic issues detected!"
            ? 0
            : item.issues.length),
        0
      )}
    </p>
  </div>
</div>
    </>
)}

{activeTab === "Code Review" && (
  <div className="editor-box">
          <div className="editor-header">
            <h2>Paste Your Code</h2>

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
            </select>
          </div>

          <textarea
            placeholder="Paste your code here..."
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />

          <div className="button-group">
  <button className="review-btn" onClick={handleReview}>
    Analyze My Code
  </button>

  <button
    className="clear-btn"
    onClick={() => {
      setCode("");
      setResults([]);
      setStatus("");
    }}
  >
    Clear Code
  </button>
</div>

          {results.length > 0 && (
            <div className="results-box">
              <h2>Code Review Results</h2>
             
{score !== null && (
  <div className="score-box">
    <h3>Code Quality Score</h3>

    <div
      className="score-circle"
      style={{
        background: `conic-gradient(${score >= 80 ? "#4ade80" : score >= 50 ? "#facc15" : "#f87171"} ${score}%, #334155 ${score}%)`
      }}
    >
      <div className="score-circle-inner">
        <strong
          style={{
            color: score >= 80 ? "#4ade80" : score >= 50 ? "#facc15" : "#f87171"
          }}
        >
          {score}
        </strong>
        <span>/100</span>
      </div>
    </div>

    <p>
     {status === "success"
  ? "Excellent!"
  : score >= 50
  ? "Needs improvement."
  : "Poor code quality."}
    </p>
  </div>
)}

     
              <p className={`status ${status}`}>
  {status === "success" && "✓ Review passed"}
  {status === "warning" && "⚠ Issues found"}
  {status === "error" && "Please enter code"}
</p>

              {results.map((issue, index) => (
                <p key={index} className={`review-result ${status}`}>
  {issue}
</p>
              ))}
            </div>
          )}
           </div>
        )}
        {activeTab === "Settings" && (
  <div className="settings-box">
    <h2>Settings</h2>
    <p>Supported Languages: Python and JavaScript</p>
    <p>Review History: Saved in your browser</p>
    <p>Backend: Flask API</p>
  </div>
)}
                  <div className="history-box">
          <h2>Review History</h2>
          <input
  type="text"
  placeholder="Search by programming language..."
  value={historySearch}
  onChange={(e) => setHistorySearch(e.target.value)}
/>
<select
  value={scoreFilter}
  onChange={(e) => setScoreFilter(e.target.value)}
>
  <option value="all">All Scores</option>
  <option value="excellent">Excellent (80–100)</option>
  <option value="average">Average (50–79)</option>
  <option value="poor">Poor (0–49)</option>
</select>
          <button
  onClick={() => {
    setHistory([]);
    localStorage.removeItem("reviewHistory");
  }}
>
  Clear History
</button>

          {history.length === 0 ? (
            <p>No reviews yet.</p>
          ) : (
            history
  .map((item, index) => ({ item, index }))
  .filter(({ item }) =>
    item.language.toLowerCase().includes(historySearch.toLowerCase()) &&
(
  scoreFilter === "all" ||
  (scoreFilter === "excellent" && item.score >= 80) ||
  (scoreFilter === "average" && item.score >= 50 && item.score < 80) ||
  (scoreFilter === "poor" && item.score < 50)
)
  )
  .map(({ item, index }) => (
              <div
  className="history-item"
  key={index}
  onClick={() => {
    setResults(item.issues);
    setCode(item.code || "");
    setLanguage(item.language);
    setScore(item.score);
    setStatus(
      item.issues[0] === "No basic issues detected!"
        ? "success"
        : "warning"
    );
  }}
>
                <p>
                  <span className={`language-badge ${item.language}`}>
  {item.language.toUpperCase()}
</span>
                  {" — "}{item.date}
                </p>
                <p>
  Score:{" "}
  <strong
    className={
      item.score >= 80
        ? "score-green"
        : item.score >= 50
        ? "score-yellow"
        : "score-red"
    }
  >
    {item.score}/100
  </strong>
</p>
                <p>
  Issues found: {item.issues[0] === "No basic issues detected!"
    ? 0
    : item.issues.length}
</p>

<button
  onClick={(e) => {
    e.stopPropagation();

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (confirmDelete) {
      setHistory((previousHistory) =>
        previousHistory.filter((_, i) => i !== index)
      );
    }
  }}
>
  Delete
</button>

</div>
            ))
          )}
                               </div>
      </main>
    </div>
  );
}

export default App;
