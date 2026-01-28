import { LinearProgress } from "@mui/material";

function Progress() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const progress = Math.min(tasks.length * 20, 100);

  return (
    <div className="container mt-4">
      <div className="page-container">
        <h2>📊 Progress Dashboard</h2>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ height: 10, borderRadius: 5, mt: 3 }}
        />

        <p className="mt-3">Completion: {progress}%</p>

        <div className="alert alert-info mt-4">
          <strong>AI Insight:</strong>{" "}
          {progress < 50
            ? "Increase consistency to boost performance."
            : "Excellent momentum! Keep it up."}
        </div>
      </div>
    </div>
  );
}

export default Progress;
