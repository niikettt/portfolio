import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        {/* Navbar */}
        <nav className="navbar">
          <h2 className="logo">Niket Mishra</h2>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/education">Education</Link>
            <Link to="/resume">Resume</Link>
          </div>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <div className="page">
                <h1>Welcome 🚀</h1>
                <p>
                  Product-oriented CS undergrad with strong foundations in
                  Software Engineering, DevOps, and AI.
                </p>
              </div>
            }
          />

          <Route
            path="/projects"
            element={
              <div className="page">
                <h1>🚀 Projects</h1>
                <div className="card">
                  <h3>NGOConnect</h3>
                  <p>
                    Blockchain-powered donation platform with ML-based fund distribution.
                  </p>
                </div>
                <div className="card">
                  <h3>CHIKITSA</h3>
                  <p>
                    AI-driven medical solution with chatbot + IoT + Blockchain.
                  </p>
                </div>
                <div className="card">
                  <h3>TraceID</h3>
                  <p>
                    CCTV-based facial recognition for missing persons (OpenCV + DL).
                  </p>
                </div>
              </div>
            }
          />

          <Route
            path="/experience"
            element={
              <div className="page">
                <h1>💼 Experience</h1>
                <div className="card">
                  <h3>Founder’s Office Intern – Cinque Automotives</h3>
                  <p>
                    Supported COO with documentation, investor updates, project management,
                    and supervised tech teams.
                  </p>
                </div>
              </div>
            }
          />

          <Route
            path="/education"
            element={
              <div className="page">
                <h1>🎓 Education</h1>
                <p>
                  <strong>B.Tech in Computer Science</strong> – VIT (2023–2027) <br />
                  GPA: 8.3/10
                </p>
              </div>
            }
          />

          <Route
            path="/resume"
            element={
              <div className="page">
                <h1>📄 Resume</h1>
                <p>Download my resume:</p>
                <a href="/resume.pdf" download className="btn">
                  Download Resume
                </a>
              </div>
            }
          />
        </Routes>

        {/* Footer */}
        <footer className="footer">
          <p>
            Made with ❤️ by Niket Mishra |{" "}
            <a href="https://github.com/niikettt" target="_blank" rel="noreferrer">
              GitHub
            </a>{" "}
            |{" "}
            <a href="https://linkedin.com/in/niikettt" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
