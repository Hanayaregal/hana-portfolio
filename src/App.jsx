
import Projects from "./Projects";
import "./App.css";

function App() {
  return (
    <>
      <header className="navbar">
        <a href="#home" className="logo">Hana<span>.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="mailto:hanayaregal21@gmail.com?subject=Hiring%20Inquiry"
          className="nav-button"
          >
            Hire Me
      </a>      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="welcome">WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Hana Yaregal</span>
            </h1>

            <h2>Aspiring Full-Stack Developer</h2>

            <p className="hero-description">
              I am a fifth-year Software Engineering student passionate
              about building useful, modern, and user-friendly applications.
            </p>

            
<div className="hero-buttons">
  <a href="#projects" className="primary-btn">
    View My Projects
  </a>

  <a href="#contact" className="secondary-btn">
    Contact Me
  </a>

  <a
    href="/Hana_Yaregal_CV.pdf"
    download="Hana_Yaregal_CV.pdf"
    className="secondary-btn"
  >
    Download CV
  </a>
</div>


            <div className="social-links">
              <a href="https://github.com/Hanayaregal"
                 target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="mailto:hanayaregal21@gmail.com">Email</a>
            </div>
          </div>

          <div className="hero-card">
  <div className="profile-circle">
    <img src="/profile.jpg" alt="Hana Yaregal" />
  </div>
  <h3>Hana Yaregal</h3>
  <p>Software Engineering Student</p>
  <span>Addis Ababa, Ethiopia</span>
</div>
        </section>

        
<section id="about" className="section about-section">
  <div className="section-heading">
    <p className="section-subtitle">GET TO KNOW ME</p>
    <h2>About Me</h2>
  </div>

  <div className="about-text">
    <p>
      I am a fifth-year Software Engineering student at Mekdela
      Amba University, expecting to graduate in 2027. I am passionate
      about software development, problem-solving, and creating
      practical technology solutions that make people's lives easier.
      I enjoy exploring new technologies and continuously improving
      my technical and professional skills.
    </p>

    <p>
      Through academic and personal projects, I have gained practical
      experience in developing web and mobile applications. My
      experience includes building user interfaces with React,
      developing backend applications using Python and Django REST
      Framework, working with databases such as MySQL and SQLite,
      and creating mobile applications using Java and Flutter.
      I have also explored machine learning using Python,
      Streamlit, and Scikit-learn.
    </p>

    <p>
      I have also participated in a team-based AI-Based Smart LMS
      project, where I gained experience with full-stack development,
      AI-powered recommendations, software testing, code reviews,
      and documentation. I value teamwork, continuous learning,
      creativity, and writing maintainable code.
    </p>

    <p>
      My career goal is to become a skilled Full-Stack Developer,
      contribute to meaningful software projects, and continue
      growing as a software engineer.
    </p>
  </div>
</section>


        
<section id="skills" className="section">
  <div className="section-heading">
    <p className="section-subtitle">WHAT I WORK WITH</p>
    <h2>Technical Skills</h2>
  </div>

  <div className="skills-grid">
    <div className="skill-card">
      <span className="skill-icon">💻</span>
      <h3>Programming</h3>
      <p>Python, Java, JavaScript</p>
    </div>

    <div className="skill-card">
      <span className="skill-icon">🎨</span>
      <h3>Frontend Development</h3>
      <p>React, HTML, CSS</p>
    </div>

    <div className="skill-card">
      <span className="skill-icon">⚙️</span>
      <h3>Backend Development</h3>
      <p>Django, Django REST Framework, REST APIs</p>
    </div>

    <div className="skill-card">
      <span className="skill-icon">🗄️</span>
      <h3>Databases</h3>
      <p>MySQL, SQLite</p>
    </div>

    <div className="skill-card">
      <span className="skill-icon">📱</span>
      <h3>Mobile Development</h3>
      <p>Android, Flutter, Dart</p>
    </div>

    <div className="skill-card">
      <span className="skill-icon">🧠</span>
      <h3>Tools & Machine Learning</h3>
      <p>Git, GitHub, Streamlit, Scikit-learn</p>
    </div>
  </div>
</section>


        <Projects />

        


<section id="education" className="section">
  <div className="section-heading">
    <p className="section-subtitle">MY ACADEMIC JOURNEY</p>
    <h2>Education</h2>
  </div>

  <div className="education-grid">
    <div className="education-card">
      <span className="education-icon">🎓</span>
      <h3>Bachelor of Science in Software Engineering</h3>
      <p>Mekdela Amba University</p>
      <p>Fifth Year | Expected Graduation: 2027</p>
    </div>

    <div className="education-card">
      <span className="education-icon">🧒</span>
      <h3>High School and Preparatory Education</h3>
      <p>Genet Abo High School and Preparatory School</p>
      <p>Grades 9–12</p>
    </div>

    <div className="education-card">
      <span className="education-icon">🧒</span>
      <h3>Primary Education</h3>
      <p>Genet Abo Primary School</p>
      <p>Grades 1–8</p>
    </div>
  </div>
</section>



       
<section id="contact" className="section contact-section">
  <div className="section-heading">
    <p className="section-subtitle">LET'S CONNECT</p>
    <h2>Contact Me</h2>
    <p>
      Have a project idea, opportunity, or question?
      I'd love to hear from you. Feel free to reach out!
    </p>
  </div>

  <div className="contact-container">

    <div className="contact-info">
      <h3>Get in Touch</h3>

      <p className="contact-intro">
        I am always interested in learning, collaborating,
        and exploring new opportunities in software development.
      </p>

      <div className="contact-item">
        <span className="contact-icon">📧</span>
        <div>
          <h4>Email</h4>
          <a href="mailto:hanayaregal21@gmail.com">
            hanayaregal21@gmail.com
          </a>
        </div>
      </div>

      <div className="contact-item">
        <span className="contact-icon">📞</span>
        <div>
          <h4>Phone</h4>
          <a href="tel:0910053045">0910053045</a>
        </div>
      </div>

      <div className="contact-item">
        <span className="contact-icon">📍</span>
        <div>
          <h4>Location</h4>
          <p>Addis Ababa, Ethiopia</p>
        </div>
      </div>

      <div className="contact-item">
        <span className="contact-icon">💻</span>
        <div>
          <h4>GitHub</h4>
          <a
            href="https://github.com/Hanayaregal"
            target="_blank"
            rel="noreferrer"
          >
            github.com/Hanayaregal
          </a>
        </div>
      </div>

      <div className="availability">
        <span className="availability-dot"></span>
        Open to learning and collaboration opportunities
      </div>
    </div>

    <div className="contact-form-card">
      <h3>Send Me a Message</h3>
      <p>Fill in the details below to contact me by email.</p>

      <form
        action="mailto:hanayaregal21@gmail.com"
        method="post"
        encType="text/plain"
      >
        <label htmlFor="contact-name">Your Name</label>
        <input
          type="text"
          id="contact-name"
          name="Name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="contact-email">Your Email</label>
        <input
          type="email"
          id="contact-email"
          name="Email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="contact-subject">Subject</label>
        <input
          type="text"
          id="contact-subject"
          name="Subject"
          placeholder="Enter message subject"
          required
        />

        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="Message"
          rows="5"
          placeholder="Write your message here..."
          required
        ></textarea>

        <button type="submit" className="contact-submit">
          Send Message →
        </button>
      </form>
    </div>

  </div>
</section>

      </main>

      <footer>
        <p>© 2026 Hana Yaregal. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
