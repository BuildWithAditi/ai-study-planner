import { TextField, Button, Rating } from "@mui/material";
import { useState } from "react";

function Feedback() {
  const [rating, setRating] = useState(0);

  return (
    <div className="container mt-4">
      <div className="page-container">
        <h2>💬 Feedback</h2>

        <Rating
          value={rating}
          onChange={(e, v) => setRating(v)}
        />

        <br /><br />

        <TextField
          label="Comments"
          fullWidth
          multiline
          rows={3}
        />

        <br /><br />

        <Button
          variant="contained"
          onClick={() => alert("Feedback Submitted")}
        >
          Submit
        </Button>
      </div>
    </div>
  );
}

export default Feedback;
