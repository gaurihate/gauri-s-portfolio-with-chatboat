import { useEffect, useRef } from "react";
import "./App.css";
import Chat from "./components/Chat";

// ─── Types ────────────────────────────────────────────────────
interface Project {
  title: string;
  description: string;
  tags: { label: string; color: "cyan" | "violet" | "pink" | "gold" }[];
}

interface SkillCategory {
  heading: string;
  skills: string[];
}

interface ContactCard {
  icon: string;
  label: string;
  value: string;
}

// ─── Data ─────────────────────────────────────────────────────
const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Chat", href: "#chat" },
  { label: "Contact", href: "#contact" },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  { heading: "Programming", skills: ["Java", "C", "JavaScript"] },
  { heading: "Frontend", skills: ["HTML", "CSS", "React.js"] },
  { heading: "Backend", skills: ["Node.js", "Express.js", "REST APIs"] },
  { heading: "Database", skills: ["MongoDB", "SQL"] },
  { heading: "Core CS", skills: ["Data Structures", "OOP", "OS", "Networks"] },
  { heading: "Tools & Security", skills: ["Git", "GitHub", "JWT", "Role Base Access Control"] },
  { heading: "Soft Skills", skills: ["Leadership", "Teamwork", "Problem Solving", "Communication"] },
];

const PROJECTS: Project[] = [
  {
    title: "E-Commerce Website — MERN Stack",
    description:
      "Full-stack e-commerce application featuring product catalog, cart, checkout, order management, JWT authentication, role-based access control, secure payment integration, and a RESTful API architecture.",
    tags: [
      { label: "React.js", color: "cyan" },
      { label: "Node.js", color: "violet" },
      { label: "MongoDB", color: "violet" },
      { label: "JWT", color: "cyan" },
      { label: "Role Base Access Control", color: "pink" },
      { label: "Payment Gateway", color: "pink" },
    ],
  },
  {
    title: "AI Career Coach — Intelligent Career Platform",
    description:
      "AI-powered career preparation platform featuring an ATS-optimized resume builder and cover letter generator, AI mock interviews with facial gesture analysis, adaptive quizzes, dashboard with real time salary and job trends and in-demand skills, AI based evaluation and tips, and secure backend integrations.",
    tags: [
      { label: "AI / ML", color: "violet" },
      { label: "Computer Vision", color: "pink" },
      { label: "MERN", color: "cyan" },
      { label: "Gemini API", color: "gold" },
    ],
  },
  {
    title: "EcoGuard — AI Deforestation Tracker",
    description:
      "A platform developed to monitor deforestation in real-time using AI and real time satellite imagery. The system detects deforested areas, visualizes them on interactive maps, and generates detailed reports.",
    tags: [
      { label: "YOLOv8", color: "gold" },
      { label: "Sentinel Hub", color: "cyan" },
      { label: "Computer Vision", color: "pink" },
    ],
  },
];

const ACHIEVEMENTS: string[] = [
  "Solved 150+ Data Structures & Algorithms problems on LeetCode",
  "Certified in MERN Stack Development",
  "Participated in Hackathon",
  "University Gymnastics Player — 3rd Place in Interschool Gymnastics State Championship",
  "University Cricket Zone Runner-Up",
];

const CONTACT_CARDS: ContactCard[] = [
  { icon: "📍", label: "Location", value: "Amravati, Maharashtra" },
  { icon: "📞", label: "Phone", value: "+91 9011300212" },
  { icon: "📧", label: "Email", value: "gaurihate03@gmail.com" },
];

// ─── ProjectCard with 3D tilt ─────────────────────────────────
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 6
      }deg) translateY(-10px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform =
        "perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)";
    }
  };

  return (
    <div
      ref={ref}
      className={`project-card project-card--${index + 1}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag.label} className={`tag tag-${tag.color}`}>
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────
function Navbar() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".navbar");
    const onScroll = () => {
      if (!nav) return;
      nav.style.padding =
        window.scrollY > 60 ? "12px 48px" : "18px 48px";
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">Gauri Hate</div>
      <div className="nav-links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="status-badge">
        <span className="status-dot" />
        Open to opportunities · Class of 2026
      </div>

      <div className="hero-eyebrow">Full Stack Developer &amp; AI Enthusiast</div>

      <h1>
        Engineered
        <br />
        for Scalable Impact
      </h1>

      <p>
        Passionate technology enthusiast transforming complex problems into
        powerful, real-world digital solutions with strategic thinking and
        innovation.
      </p>

      <div className="hero-buttons">
        <a href="https://github.com/gaurihate" target="_blank" rel="noreferrer" className="primary-btn">
          GitHub Profile
        </a>
        <a href="https://www.linkedin.com/in/gauri-hate-b287a7306" target="_blank" rel="noreferrer" className="primary-btn">
          LinkedIn
        </a>
        <a href="https://leetcode.com/u/gauri_hate" target="_blank" rel="noreferrer" className="primary-btn">
          LeetCode
        </a>
      </div>

      <div className="scroll-hint">
        <span className="scroll-label">Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────
function About() {
  return (
    <section className="section" id="about">
      <h2>About Me</h2>
      <div className="about-text">
        Motivated Information Technology undergraduate pursuing a Bachelor of
        Engineering in IT from Prof. Ram Meghe Institute of Technology &amp;
        Research, Badnera (CGPA:{" "}
        <strong style={{ color: "var(--accent-cyan)" }}>7.96</strong>). Secured
        96.60% in 10th and 81.17% in 12th. Skilled in full-stack development
        and problem-solving, seeking an entry-level Software Engineer or Full
        Stack Developer role to build scalable, real-world solutions.
        <div className="about-meta">
          <span className="meta-chip">📍 <strong>Amravati, MH</strong></span>
          <span className="meta-chip">🎓 <strong>B.E. IT 2026</strong></span>
          <span className="meta-chip">⭐ <strong>CGPA 7.96</strong></span>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────
function Skills() {
  return (
    <section className="section" id="skills">
      <h2>Technical Skills</h2>
      <div className="skills-grid">
        {SKILL_CATEGORIES.map((cat) => (
          <div key={cat.heading} className="skill-category">
            <h4>{cat.heading}</h4>
            {cat.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────
function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>
      {PROJECTS.map((project, i) => (
        <ProjectCard key={project.title} project={project} index={i} />
      ))}
    </section>
  );
}

// ─── Achievements ─────────────────────────────────────────────
function Achievements() {
  return (
    <section className="section">
      <h2>Certifications &amp; Achievements</h2>
      <ul className="achievements">
        {ACHIEVEMENTS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────
function Contact() {
  return (
    <section className="section contact" id="contact">
      <h2>Contact</h2>
      <div className="contact-grid">
        {CONTACT_CARDS.map((card) => (
          <div key={card.label} className="contact-card">
            <div className="icon">{card.icon}</div>
            <div className="label">{card.label}</div>
            <div className="value">{card.value}</div>
          </div>
        ))}
      </div>
      <div className="social-links">
        <a href="https://github.com/gaurihate" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/gauri-hate-b287a7306"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://leetcode.com/u/gauri_hate"
          target="_blank"
          rel="noreferrer"
        >
          LeetCode
        </a>
      </div>
    </section>
  );
}

// ─── AI Resume Chat Section ───────────────────────────────────
function AiChat() {
  return (
    <section className="section chat-section" id="chat">
      <h2>AI Resume Chat</h2>
      <p className="chat-subtitle">
        Ask anything about my experience, skills, projects, or achievements.
      </p>
      <Chat />
    </section>
  );
}

// ─── Divider ──────────────────────────────────────────────────
function Divider() {
  return <div className="divider" />;
}

// ─── App (root) ───────────────────────────────────────────────
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Divider />
      <Skills />
      <Divider />
      <Projects />
      <Divider />
      <Achievements />
      <Divider />
      <AiChat />
      <Divider />
      <Contact />
    </div>
  );
}
