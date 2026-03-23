import { useState } from "react";

export default function GetRiskAnalysis() {

  const [village, setVillage] = useState("");
  const [surveyNo, setSurveyNo] = useState("");
  const [ownerName, setOwnerName] = useState("");

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/property/search/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          village,
          survey_no: surveyNo,
          owner_name: ownerName
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setResult(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <h2>Property Risk Analysis</h2>

      <input
        type="text"
        placeholder="Village"
        value={village}
        onChange={(e) => setVillage(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="text"
        placeholder="Survey Number"
        value={surveyNo}
        onChange={(e) => setSurveyNo(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="text"
        placeholder="Owner Name"
        value={ownerName}
        onChange={(e) => setOwnerName(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
      />

      <button
        onClick={handleSearch}
        style={{
          padding: "10px 20px",
          backgroundColor: "#1e3a8a",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Check Risk Analysis
      </button>

      {loading && (
        <p style={{ marginTop: "20px" }}>
          Generating Risk Report...
        </p>
      )}

      {error && (
        <p style={{ marginTop: "20px", color: "red" }}>
          {error}
        </p>
      )}

      {/* {result && (
        <div style={{ marginTop: "30px", padding: "20px", border: "1px solid #ddd" }}>
          <h3>Risk Score: {result.risk_analysis.risk_score}</h3>
          <p>Risk Level: {result.risk_analysis.risk_level}</p>

          <a
            href={`http://127.0.0.1:8000${result.pdf_url}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "green", fontWeight: "bold" }}
          >
            Download PDF Report
          </a>
        </div>
      )} */}
      {result && (
  <div
    style={{
      marginTop: "30px",
      padding: "25px",
      borderRadius: "10px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      backgroundColor: "#f9fafb"
    }}
  >
    <h3 style={{ marginBottom: "10px" }}>
      Risk Score:
      <span style={{ color: "#1e3a8a", fontWeight: "bold", marginLeft: "8px" }}>
        {result.risk_analysis.risk_score} / 100
      </span>
    </h3>

    <p>
      Risk Level:
      <span
        style={{
          marginLeft: "8px",
          fontWeight: "bold",
          color:
            result.risk_analysis.risk_level === "Low"
              ? "green"
              : result.risk_analysis.risk_level === "Medium"
              ? "orange"
              : "red"
        }}
      >
        {result.risk_analysis.risk_level}
      </span>
    </p>

    <div style={{ marginTop: "20px" }}>
      <a
        href={`http://127.0.0.1:8000${result.pdf_url}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: "10px 20px",
          backgroundColor: "#16a34a",
          color: "white",
          textDecoration: "none",
          borderRadius: "5px"
        }}
      >
        Download PDF Report
      </a>
    </div>
  </div>
)}
    </div>
  );
}