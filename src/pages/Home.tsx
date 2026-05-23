import {
  Mail,
  ExternalLink,
  Code2,
  Brain,
  Database,
  Globe,
} from "lucide-react";

export default function Home() {
  const skills = [
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Python",
    "TensorFlow",
  ];

 const projects = [
  {
    title: "JWT Authentication",
    desc: "Secure authentication system using JWT.",
    link: "https://github.com//chetanverma001/AuthApp",
  },
  {
    title: " My Portfolio",
    desc: "My Portfolio Website",
    link: "https://github.com/chetanverma001/my_portfolio_website",
  },
  {
    title: "Jaggery Store",
    desc: "E-commerce website project.",
    link: "https://github.com/chetanverma001/frontend-vinegar-and-jaggery-store",
  },
];

  return (
    <div>

      {/* NAVBAR */}

      <header>
        <nav className="container navbar">

          <h1 className="logo">
            Chetan Verma
          </h1>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

        </nav>
      </header>

      {/* HERO */}

      <section >

        <div className="container hero">

          <div>

            <h1 className="hero-title">
              Full Stack Developer &
              <span className="highlight"> AI/ML Enthusiast</span>
            </h1>

            <p className="hero-text">
              Passionate developer focused on building scalable
              web applications and AI-powered solutions.
            </p>

            <div>
              <a href="#contact" className="btn">
                <Mail size={18} />
                Contact Me
                </a>
              <a href="#projects" className="btn secondary-btn">
                <ExternalLink size={18} />
                Projects
                </a>
            </div>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
              alt="Developer"
              className="hero-img"
            />

          </div>

        </div>

      </section>

      {/* ABOUT */}

      <section id="about">

        <div className="container">

          <h2>About Me</h2>

          <div className="about-grid">

            <div>

              <p className="hero-text">
                I am a B.Tech AIML student passionate about
                modern web development and AI technologies.
              </p>

              <p className="hero-text">
                I enjoy building scalable applications using
                React, Node.js and Machine Learning.
              </p>

            </div>

            <div className="card">

              <div className="feature">
                <Code2 />
                <span>Full Stack Development</span>
              </div>

              <div className="feature">
                <Brain />
                <span>AI/ML Development</span>
              </div>

              <div className="feature">
                <Database />
                <span>Database Design</span>
              </div>

              <div className="feature">
                <Globe />
                <span>Web Development</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SKILLS */}

      <section id="skills">

        <div className="container">

          <h2>Skills</h2>

          <div className="skills">

            {skills.map((skill) => (
              <span key={skill} className="badge">
                {skill}
              </span>
            ))}

          </div>

        </div>

      </section>

      {/* PROJECTS */}

      <section id="projects">

        <div className="container">

          <h2>Projects</h2>

          <div className="projects">

            {projects.map((project) => (

              <div className="card" key={project.title}>

                <h3>{project.title}</h3>

                <p className="hero-text">
                  {project.desc}
                </p>

              <a
               href={project.link}
                target="_blank"
                className="btn"
                >
                View Project
                </a>
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section id="contact" className="contact-section">

        <div className="container center">

          <h2 className="white">
            Let's Connect
          </h2>

          <p className="contact-text">
            Feel free to contact me for projects and collaborations.
          </p>
          <div className="contact-buttons">

  <a
    href="chetankumarvermam@gmail.com"
    className="btn white-btn"
  >
    <Mail size={18} />
    Email Me
  </a>

  <a
    href="https://www.linkedin.com/in/chetan-verma-4139a7305"
    target="_blank"
    className="btn"
  >
    LinkedIn
  </a>

  <a
    href="https://github.com/chetanverma001"
    target="_blank"
    className="btn"
  >
    GitHub
  </a>

</div>
       
        </div>

      </section>

      {/* FOOTER */}

      <footer>
        © 2026 Chetan Verma. All rights reserved.
      </footer>

    </div>
  );
}