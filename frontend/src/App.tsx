import "./App.css";
import Chat from "./components/Chat.tsx";
function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Gauri Hate</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <h1>Full Stack Developer & AI Enthusiast</h1>
        <p>
          Motivated Information Technology undergraduate building scalable
          real-world software solutions using MERN Stack and AI technologies.
        </p>
        <div className="hero-buttons">
          <a href="https://github.com/gaurihate" target="_blank">
            <button className="primary-btn">GitHub</button>
          </a>
          <a href="https://www.linkedin.com/in/gauri-hate-b287a7306" target="_blank">
            <button className="secondary-btn">LinkedIn</button>
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I am currently pursuing Bachelor of Engineering in Information Technology
          (2022–2026) from Prof. Ram Meghe Institute of Technology and Research,
          Badnera with CGPA 7.96. I specialize in MERN Stack development,
          Data Structures and Algorithms (Java), Object-Oriented Programming,
          and RESTful API development.
        </p>
      </section>

      {/* EDUCATION */}
      <section className="section">
        <h2>Education</h2>
        <ul className="education">
          <li><strong>B.E. Information Technology (2022–2026)</strong> – CGPA: 7.96</li>
          <li>Higher Secondary (XII) – 81.17%</li>
          <li>Secondary (X) – 96.60%</li>
        </ul>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>E-Commerce Website (MERN Stack)</h3>
          <p>
            Full-stack e-commerce application with product catalog, cart, checkout,
            order management, JWT authentication, role-based access control,
            and secure payment integration.
          </p>
        </div>

        <div className="project-card">
          <h3>AI Career Coach – Intelligent Career Platform</h3>
          <p>
            AI-powered platform with ATS-optimized resume builder, AI mock interviews
            with facial gesture analysis, adaptive quizzes, and secure API integrations.
          </p>
        </div>

        <div className="project-card">
          <h3>EcoGuard – AI Deforestation Tracker</h3>
          <p>
            Real-time deforestation detection system using YOLOv8,
            Sentinel Hub API integration, satellite image analysis,
            and interactive map visualization.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <h2>Technical Skills</h2>
        <div className="skills">
          <span>Java</span>
          <span>C</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>SQL</span>
          <span>RESTful APIs</span>
          <span>JWT Authentication</span>
          <span>Data Structures</span>
          <span>OOP</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section">
        <h2>Certifications & Achievements</h2>
        <ul className="achievements">
          <li>Solved 150+ DSA problems on LeetCode</li>
          <li>Certified in MERN Stack Development</li>
          <li>Participated in Devethon Hackathon</li>
          <li>University Gymnastics Player – 3rd Place</li>
          <li>University Cricket Zone Runner-Up</li>
        </ul>
      </section>


      {/* AI CHAT SECTION */}
      <section className="section">
        <h2>AI Resume Chat</h2>
        <p className="subtitle">
          Ask anything about my experience, skills, or projects.
        </p>

        <Chat />
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <h2>Contact Me</h2>
        <p>📍 Amravati, Maharashtra</p>
        <p>📞 +91 9011300212</p>
        <p>📧 gaurihate03@gmail.com</p>

        <div className="social-links">
          <a href="https://github.com/gaurihate" target="_blank">GitHub</a>
          <a href="https://www.linkedin.com/in/gauri-hate-b287a7306" target="_blank">LinkedIn</a>
          <a href="https://leetcode.com/u/gauri_hate" target="_blank">LeetCode</a>
        </div>
      </section>

    </div>
  );
}

export default App;