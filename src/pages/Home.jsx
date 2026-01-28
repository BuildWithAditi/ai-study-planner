import { Button } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

function Home() {
  return (
    <div className="container mt-5">
      <div className="page-container text-center">
        <AutoAwesomeIcon sx={{ fontSize: 60, color: "#1976d2" }} />
        <h1 className="mt-3">AI Study Planner</h1>
<p className="mt-2 text-white">
          Plan smarter. Focus better. Track progress intelligently.
        </p>

        <Button
          variant="contained"
          size="large"
          href="/planner"
          sx={{ mt: 3 }}
        >
          Start Planning
        </Button>
      </div>
    </div>
  );
}

export default Home;
