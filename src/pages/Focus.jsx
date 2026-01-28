import { useState, useEffect } from "react";
import { Button } from "@mui/material";

function Focus() {
  const [time, setTime] = useState(25 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container mt-4">
      <div className="page-container text-center">
        <h2>⏳ Focus Timer</h2>

        <h1 className="display-3 mt-3">
          {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
        </h1>

        <Button
          variant="outlined"
          size="large"
          onClick={() => setTime(25 * 60)}
        >
          Restart Session
        </Button>
      </div>
    </div>
  );
}

export default Focus;
