// src/pages/LandingPage.js
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import "./LandingPage.css"; // optional for custom styles

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="hero">
        <h1>Welcome to MicroLearning</h1>
        <p>Learn, track, and grow your skills faster than ever.</p>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate("/login")}
        >
          Get Started
        </Button>
      </header>

      <section className="features">
        <div className="feature">
          <h2>📚 Easy Learning</h2>
          <p>Simple, structured modules to boost your knowledge.</p>
        </div>
        <div className="feature">
          <h2>⚡ Fast Access</h2>
          <p>Login anytime, anywhere, securely and quickly.</p>
        </div>
        <div className="feature">
          <h2>👨‍🎓 For Everyone</h2>
          <p>Whether you’re a student or pro, we’ve got you covered.</p>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} MicroLearning. All rights reserved.</p>
      </footer>
    </div>
  );
}
