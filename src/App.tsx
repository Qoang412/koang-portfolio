
import { useState } from "react";

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  images: string[];
  github: string;
};

const CV_PATH = "/Koang_Duay_Gatluak_CV.docx";



const projects: Project[] = [
  {
    number: "01",
    name: "SpendWise",
    category: "FINANCIAL TECHNOLOGY",
    description:
      "A personal finance and budget tracking application for managing income, expenses, transactions and financial activities.",
    technologies: ["JavaScript", "HTML", "CSS", "LocalStorage"],
    images: [
      "/images/spendwise-1.webp",
      "/images/spendwise-2.webp",
      "/images/spendwise-3.webp",
    ],
    github: "https://github.com/Qoang412/SpendWise",
  },
  {
    number: "02",
    name: "The Women Echo",
    category: "SOCIAL IMPACT",
    description:
      "A platform designed to amplify refugee women's voices and connect women and girls with relevant support organizations.",
    technologies: ["React", "Node.js", "Express", "CSS"],
    images: ["/images/the-women-echo/women-echo-1.jpg", "/images/the-women-echo/women-echo-2.jpg", "/images/the-women-echo/women-echo-3.jpg"],
    github: "",
  },
  {
    number: "03",
    name: "East Wing Kid",
    category: "CREATIVE PROJECT",
    description:
      "An additional creative project in my portfolio. More project information and demonstrations will be added soon.",
    technologies: [],
    images: ["/images/east-wing-kid/wireframe-1.jpg", "/images/east-wing-kid/wireframe-2.jpg", "/images/east-wing-kid/wireframe-3.jpg"],
    github: "",
  },
];

const experiences = [
  {
    role: "Programme Manager",
    organization: "JUNUBIN VOICE MEDIA",
    description: "Programme coordination and media activities.",
  },
  {
    role: "Script Writer, Interviewer, Marketer & Editor",
    organization: "THE NILE VISUALS MEDIA",
    description:
      "Article writing, interviewing, marketing, editing and creative storytelling.",
  },
  {
    role: "Software Engineering Training",
    organization: "PLP & URISE",
    description:
      "Full Stack Development Engineering with PLP at Code With Us Hub, alongside URISE certificates in Communication Skills, Cultural Diversity and Business Enterprise.",
  },
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <main className={`portfolio ${dark ? "dark" : "light"}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html { scroll-behavior: smooth; }

        body {
          font-family: 'DM Sans', sans-serif;
        }

        .portfolio {
          --bg: #08120f;
          --surface: #101e19;
          --text: #f3f8f5;
          --muted: #a5b7ad;
          --green: #35dc89;
          --border: rgba(255,255,255,.1);
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          transition: background .3s, color .3s;
          overflow: hidden;
        }

        .portfolio.light {
          --bg: #f4f8fb;
          --surface: #e5f0f7;
          --text: #142c32;
          --muted: #52666e;
          --green: #078b59;
          --border: rgba(0,0,0,.12);
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button {
          font: inherit;
          cursor: pointer;
        }

        .container {
          width: min(1160px, 90%);
          margin: auto;
        }

        /* NAVIGATION */

        .navbar {
          height: 78px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 5%;
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 20;
          background: var(--bg);
        }

        .logo {
          font: 700 26px 'Space Grotesk';
          color: var(--green);
        }

        .logo span { color: var(--text); }

        .nav-links {
          display: flex;
          gap: 25px;
          align-items: center;
        }

        .nav-links a {
          color: var(--muted);
          font-size: 13px;
          transition: .2s;
        }

        .nav-links a:hover { color: var(--green); }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .theme-btn, .menu-btn {
          background: var(--surface);
          color: var(--text);
          border: 1px solid var(--border);
          padding: 10px 13px;
          border-radius: 9px;
        }

        .menu-btn { display: none; }

        /* HERO */

        .hero {
          min-height: 680px;
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: center;
          gap: 55px;
          padding-top: 65px;
          padding-bottom: 65px;
        }

        .eyebrow {
          color: var(--green);
          letter-spacing: 3px;
          font-size: 12px;
          font-weight: 800;
          margin-bottom: 22px;
        }

        .hero h1 {
          font: 700 clamp(40px, 6vw, 74px)/1.1 'Space Grotesk';
          margin-bottom: 20px;
        }

        .hero h1 span, .hero h2 span { color: var(--green); }

        .hero h2 {
          color: var(--muted);
          font-size: clamp(19px, 2.5vw, 26px);
          margin-bottom: 22px;
        }

        .hero-description {
          color: var(--muted);
          line-height: 1.9;
          max-width: 570px;
          font-size: 15px;
        }

        .buttons {
          display: flex;
          gap: 14px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 22px;
          border-radius: 9px;
          font-size: 13px;
          font-weight: 700;
          transition: .25s;
          cursor: pointer;
        }

        .btn-primary {
          background: var(--green);
          color: #06140e;
        }

        .btn-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px #35dc8940;
        }

        .btn-outline { border: 1px solid var(--border); }

        .btn-outline:hover {
          border-color: var(--green);
          color: var(--green);
        }

        .btn-cv {
          background: transparent;
          color: var(--green);
          border: 1px solid var(--green);
        }

        .btn-cv:hover {
          background: var(--green);
          color: #06140e;
          transform: translateY(-4px);
        }

        .photo-area {
          display: flex;
          justify-content: center;
          position: relative;
        }

        .photo-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          background: #35dc8925;
          filter: blur(90px);
          border-radius: 50%;
        }

        .photo-frame {
          width: min(350px, 100%);
          height: 440px;
          padding: 8px;
          border: 2px solid var(--green);
          border-radius: 48% 48% 24px 24px;
          box-shadow: 0 0 50px #35dc8925;
          position: relative;
          z-index: 1;
          animation: float 5s ease-in-out infinite;
        }

        .photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 25%;
          border-radius: inherit;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        /* SECTIONS */

        .section {
          padding: 100px 0;
          scroll-margin-top: 80px;
        }

        .section-heading {
          font: 700 clamp(30px, 4vw, 45px) 'Space Grotesk';
          margin-bottom: 18px;
        }

        .section-heading span { color: var(--green); }

        .muted {
          color: var(--muted);
          line-height: 1.9;
          font-size: 15px;
        }

        .section-intro {
          max-width: 650px;
          margin-bottom: 45px;
        }

        /* ABOUT */


        .about-intro {
          display: grid;
          grid-template-columns: 180px minmax(0, 1fr);
          align-items: center;
          gap: 25px;
        }
        .about-profile {
          width: 180px;
          height: 220px;
          padding: 5px;
          border-radius: 22px;
          background: linear-gradient(135deg, #35dc89, #078b59);
          box-shadow: 0 0 30px rgba(53, 220, 137, .3);
          overflow: hidden;
        }
        .about-profile-photo {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
          border-radius: 18px;
        }
        @media (max-width: 900px) {
          .about-intro { grid-template-columns: 1fr; gap: 20px; }
          .about-profile { margin: 0 auto; }
        }

        .about-section {
          background: #dff1fa;
          color: #183b49;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .about-section .section-heading { color: #183b49; }

        .about-section .muted { color: #526b77; }

        .about-card {
          background: white;
          padding: 30px;
          border-radius: 18px;
          color: #183b49;
          box-shadow: 0 15px 40px #163d4b12;
        }

        .about-card h3 {
          margin-bottom: 18px;
          font: 700 23px 'Space Grotesk';
        }

        .about-card p {
          color: #526b77;
          line-height: 1.8;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          margin-top: 25px;
        }

        .stat {
          background: #e5f0f7;
          border-radius: 13px;
          padding: 20px;
        }

        .stat strong {
          display: block;
          color: #078b59;
          font-size: 22px;
          margin-bottom: 7px;
        }

        .stat span {
          font-size: 12px;
          color: #526b77;
        }

        /* SKILLS */

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        .skill {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 23px 12px;
          text-align: center;
          border-radius: 12px;
          font-weight: 600;
          font-size: 14px;
          transition: .25s;
        }

        .skill:hover {
          transform: translateY(-6px);
          border-color: var(--green);
          color: var(--green);
        }

        /* PROJECTS */

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          align-items: stretch;
        }

        .project-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 17px;
          padding: 22px;
          overflow: hidden;
          transition: .3s;
          min-width: 0;
        }

        .project-card:hover {
          transform: translateY(-7px);
          border-color: var(--green);
          box-shadow: 0 15px 40px #35dc8915;
        }

        .project-number {
          font: 700 36px 'Space Grotesk';
          color: var(--green);
        }

        .project-category {
          color: var(--green);
          font-size: 10px;
          letter-spacing: 1.5px;
          margin: 15px 0 12px;
        }

        .project-card h3 {
          font: 700 23px 'Space Grotesk';
          margin-bottom: 14px;
        }

        .project-card p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .project-gallery {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
          margin-bottom: 22px;
          overflow: hidden;
          border-radius: 12px;
        }

        .project-gallery img {
          width: 100%;
          height: 120px;
          display: block;
          object-fit: cover;
          border-radius: 9px;
          transition: transform .4s ease;
        }

        .project-gallery img:first-child {
          grid-column: 1 / -1;
          height: 180px;
        }

        .project-gallery img:hover { transform: scale(1.04); }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 20px;
        }

        .tag {
          font-size: 11px;
          background: #35dc8918;
          color: var(--green);
          padding: 7px 9px;
          border-radius: 6px;
        }

        .project-card .buttons { margin-top: 22px; }

        .project-card .btn {
          padding: 11px 15px;
          font-size: 12px;
        }

        /* EXPERIENCE */

        .experience-list {
          display: grid;
          gap: 18px;
          max-width: 850px;
        }

        .experience-card {
          padding: 25px;
          border: 1px solid var(--border);
          background: var(--surface);
          border-radius: 14px;
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: center;
        }

        .experience-card h3 {
          margin-bottom: 8px;
          font: 700 19px 'Space Grotesk';
        }

        .experience-card p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.7;
        }

        .experience-card strong {
          color: var(--green);
          font-size: 12px;
        }

        /* CONTACT */

        .contact-box {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          text-align: center;
          padding: 65px 25px;
        }

        .contact-box p {
          max-width: 570px;
          margin: auto;
        }

        .contact-box .buttons { justify-content: center; }

        .contact-box .btn { overflow-wrap: anywhere; }

        /* FOOTER */

        footer {
          padding: 30px 5%;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
          color: var(--muted);
          font-size: 13px;
        }

        .social-link {
          color: var(--green);
          font-weight: 700;
        }

        /* TABLET */

        @media (max-width: 950px) {
          .nav-links { gap: 13px; }
          .nav-links a { font-size: 11px; }
          .hero { gap: 30px; }
          .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .skills-grid { grid-template-columns: repeat(3, 1fr); }
        }

        /* MOBILE */

        @media (max-width: 680px) {
          .navbar { height: 70px; }
          .menu-btn { display: block; }

          .nav-links {
            display: none;
            position: absolute;
            top: 69px;
            left: 0;
            width: 100%;
            background: var(--bg);
            padding: 22px 5%;
            flex-direction: column;
            align-items: stretch;
            border-bottom: 1px solid var(--border);
          }

          .nav-links.open { display: flex; }

          .nav-links a {
            font-size: 15px;
            padding: 9px;
          }

          .hero {
            grid-template-columns: 1fr;
            text-align: center;
            padding-top: 60px;
            gap: 45px;
          }

          .hero-description { margin: auto; }
          .hero .buttons { justify-content: center; }

          .photo-frame {
            width: 290px;
            height: 390px;
          }

          .about-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .projects-grid { grid-template-columns: 1fr; }

          .project-gallery img { height: 110px; }
          .project-gallery img:first-child { height: 175px; }

          .experience-card {
            align-items: flex-start;
            flex-direction: column;
          }

          .section { padding: 75px 0; }

          footer {
            flex-direction: column;
            text-align: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* NAVIGATION */}

      <header className="navbar">
        <a className="logo" href="#home">KD<span>.</span></a>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-btn"
            onClick={() => setDark(!dark)}
            aria-label="Toggle color theme"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* HOME */}

      <section className="hero container" id="home">
        <div>
          <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Koang Duay Gatluak</span>
          </h1>

          <h2>Software Developer & Creative Professional</h2>

          <p className="hero-description">
            I build modern digital experiences through software development,
            creative design and storytelling. I am passionate about using
            technology to solve real-world problems and create meaningful
            impact.
          </p>

          <div className="buttons">
            <a className="btn btn-primary" href="#projects">
              Explore My Work ↗
            </a>

            <a
              className="btn btn-cv"
              href={CV_PATH}
              download="Koang_Duay_Gatluak_CV.docx"
            >
              ↓ Download My CV
            </a>

            <a className="btn btn-outline" href="#contact">
              Let's Connect
            </a>
          </div>
        </div>

        <div className="photo-area">
          <div className="photo-glow"></div>
          <div className="photo-frame">
            <img
              src="/koang-profile-photo.jpg"
              alt="Koang Duay Gatluak"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}

<section className="section about-section" id="about">
  <div className="container about-grid">

    <div className="about-intro">
      <div className="about-profile">
        <img
          src="/koang-profile-photo.jpg"
          alt="Koang Duay Gatluak - Software Developer"
          className="about-profile-photo"
        />
      </div>

      <div>
        <p className="eyebrow">GET TO KNOW ME</p>

        <h2 className="section-heading">
          About <span>Me</span>
        </h2>

        <p className="muted">
          I am Koang Duay Gatluak, an aspiring full-stack software
          engineer with an interest in modern web technologies,
          digital innovation and creative media.

          <br /><br />

          My interests include building web applications, solving
          community challenges, photography, videography and storytelling.
          I believe technology and creativity can work together to make
          a positive difference.
        </p>
      </div>
    </div>

    <div className="about-card">
      <h3>My Professional Journey</h3>

      <p>
        I continue to develop my technical and creative abilities
        through practical projects, professional learning and
        community-focused initiatives.
      </p>

      <div className="stats">
        <div className="stat">
          <strong>03+</strong>
          <span>Featured Projects</span>
        </div>

        <div className="stat">
          <strong>13+</strong>
          <span>Technical & Creative Skills</span>
        </div>

        <div className="stat">
          <strong>Full-Stack</strong>
          <span>Development Focus</span>
        </div>

        <div className="stat">
          <strong>Creative</strong>
          <span>Media & Storytelling</span>
        </div>
      </div>
    </div>

  </div>
</section>



      {/* PROJECTS */}

      <section className="section container" id="projects">
        <div className="section-intro">
          <p className="eyebrow">SELECTED WORK</p>

          <h2 className="section-heading">
            Featured <span>Projects</span>
          </h2>

          <p className="muted">
            A selection of projects demonstrating my interests in
            software engineering, creativity and social impact.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              {project.images.length > 0 && (
                <div className="project-gallery">
                  {project.images.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${project.name} screenshot ${index + 1}`}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}

              <div className="project-number">{project.number}</div>

              <div className="project-category">
                {project.category}
              </div>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              {project.technologies.length > 0 && (
                <div className="tags">
                  {project.technologies.map((technology) => (
                    <span className="tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              )}

              {project.github && (
                <div className="buttons">
                  <a
                    className="btn btn-primary"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View GitHub ↗
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}

      <section className="section container" id="experience">
        <div className="section-intro">
          <p className="eyebrow">MY BACKGROUND</p>

          <h2 className="section-heading">
            Experience & <span>Learning</span>
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((item) => (
            <article
              className="experience-card"
              key={item.organization}
            >
              <div>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
              </div>

              <strong>{item.organization}</strong>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section className="section container" id="contact">
        <div className="contact-box">
          <p className="eyebrow">LET'S WORK TOGETHER</p>

          <h2 className="section-heading">
            Have a project in <span>Mind?</span>
          </h2>

          <p className="muted">
            I welcome opportunities to collaborate, learn, build useful
            solutions and contribute to meaningful projects.
          </p>

          <div className="buttons">
            <a
              className="btn btn-primary"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=luakqoangduay@gmail.com&su=Portfolio%20Enquiry&body=Hello%20Koang%2C%0A%0AI%20would%20like%20to%20connect%20with%20you."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send an email to Koang Duay Gatluak"
            >
              Email Me ↗
            </a>

            <a
              className="btn btn-outline"
              href="tel:+254758154477"
            >
              Call Me ↗
            </a>

            <a
              className="btn btn-outline"
              href="https://www.linkedin.com/in/luak-qoang-duay-231857378"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              className="btn btn-outline"
              href="https://www.instagram.com/luakqoangduay/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram ↗
            </a>

            <a
              className="btn btn-primary"
              href="https://github.com/Qoang412"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on GitHub ↗
            </a>

            <a
              className="btn btn-cv"
              href={CV_PATH}
              download="Koang_Duay_Gatluak_CV.docx"
            >
              Download My CV ↓
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <p>
          © {new Date().getFullYear()} Koang Duay Gatluak.
          All rights reserved.
        </p>

        <a
          className="social-link"
          href="https://github.com/Qoang412"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>

        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default App;
