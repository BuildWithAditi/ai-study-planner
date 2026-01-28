import { useState } from "react";
import {
  TextField,
  Button,
  Checkbox,
  IconButton,
  Chip,
  LinearProgress
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import PsychologyIcon from "@mui/icons-material/Psychology";

function Planner() {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  const addTask = () => {
    if (!task.trim()) return;
    const updated = [...tasks, { text: task, completed: false, priority }];
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    setTask("");
    setPriority("Medium");
  };

  const toggleComplete = (index) => {
    const updated = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length ? (completedCount / tasks.length) * 100 : 0;

  const aiMessage =
    progress < 40
      ? "Start small, stay consistent."
      : progress < 80
      ? "Great momentum! Keep building discipline."
      : "Excellent focus! You're performing at your best.";

  const priorityColor = (p) =>
    p === "High" ? "error" : p === "Medium" ? "warning" : "success";

  return (
    <div className="container mt-4">
      <div className="page-container">

        {/* HEADER */}
        <div className="d-flex align-items-center mb-4">
          <PsychologyIcon
            sx={{
              fontSize: 42,
              color: "#00e5ff",
              mr: 1,
              filter: "drop-shadow(0 0 6px #00e5ff)"
            }}
          />
          <h2 className="m-0">AI Study Planner</h2>
        </div>

        {/* INPUT */}
        <div className="row g-2">
          <div className="col-md-8">
            <TextField
              label="Enter Study Task"
              fullWidth
              autoFocus
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />
          </div>

          <div className="col-md-2">
            <select
              className="form-select h-100"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div className="col-md-2">
            <Button variant="contained" fullWidth onClick={addTask}>
              Add
            </Button>
          </div>
        </div>

        {/* PROGRESS */}
        <div className="mt-4">
          <div className="d-flex justify-content-between">
            <strong>Progress</strong>
            <span>{completedCount}/{tasks.length} Completed</span>
          </div>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 10,
              borderRadius: 5,
              mt: 1,
              "& .MuiLinearProgress-bar": {
                background: "linear-gradient(90deg,#00e5ff,#ff00ff)"
              }
            }}
          />
        </div>

       {/* AI MESSAGE */}
<div
  className="mt-4 p-3 rounded"
  style={{
    background: "rgba(15, 23, 42, 0.8)",   // dark slate
    border: "1px solid #1e293b",           // subtle border
    color: "#e5e7eb"                       // soft white text
  }}
>
  🤖 <strong style={{ color: "#94a3b8" }}>Insight: </strong>

  {aiMessage}
</div>


        {/* TASK LIST */}
        <div className="mt-4">
          {tasks.map((t, index) => (
            <div
              key={index}
              className={`d-flex align-items-center justify-content-between px-3 py-2 mb-2 task-item ${
                t.completed ? "task-completed" : ""
              }`}
            >
              <div className="d-flex align-items-center gap-2">
                <Checkbox
                  checked={t.completed}
                  onChange={() => toggleComplete(index)}
                />

                <span
  style={{
    fontSize: "16px",
    color: "#f1f5f9",          // soft white
    textDecoration: t.completed ? "line-through" : "none",
    opacity: t.completed ? 0.6 : 1
  }}
>
  {t.text}
</span>


          <Chip
  label={t.priority}
  size="small"
  color={priorityColor(t.priority)}
  sx={{
    ml: 2,
    fontWeight: 500,
    opacity: 0.9
  }}
/>

              </div>

              <IconButton color="error" onClick={() => deleteTask(index)}>
                <DeleteIcon />
              </IconButton>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Planner;
