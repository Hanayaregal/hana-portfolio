
function Projects() {
  const projects = [
    {
      icon: "📚",
      title: "AI-Based Smart LMS",
      type: "Academic Team Project",
      description:
        "A smart library management system that provides book management, borrowing and return services, digital resources, and AI-powered book recommendations. It also includes user management, fines, payments, and administrative dashboards.",
      technologies: "React.js, Python, Django REST Framework, MySQL",
      github: "https://github.com/Lulieeliyas/AI-Based-Smart-LMS",
    },
    {
      icon: "🌍",
      title: "World Explorer App",
      type: "Personal Project",
      description:
        "A mobile application that allows users to explore countries and continents, view country information and flags, navigate African regions, access a global leaderboard, and use offline features.",
      technologies: "Flutter, Dart",
      github: "https://github.com/Hanayaregal/World-Explorer-App",
    },
    {
      icon: "🎓",
      title: "Student Registration Portal",
      type: "Personal Project",
      description:
        "An Android application that allows students to register, log in, view their profiles, change passwords, and manage their accounts.",
      technologies: "Java, Android, SQLite",
      github: "https://github.com/Hanayaregal/Student_Registration_Portal",
    },
    {
      icon: "📊",
      title: "Student Performance Prediction",
      type: "Personal Project",
      description:
        "A machine learning project focused on student performance prediction, with model training and a Streamlit application for presenting the project.",
      technologies: "Python, Streamlit, Scikit-learn",
      github: "https://github.com/Hanayaregal/student_performance_prediction",
    },
    {
      icon: "📝",
      title: "Online Quiz System",
      type: "Personal Project",
      description:
        "An Android quiz application that supports student registration and login, multiple-choice questions, automatic score calculation, previous score tracking, and administrator question management.",
      technologies: "Java, Android, SQLite",
      github: "https://github.com/Hanayaregal/Online-Quiz-System",
    },
    {
      icon: "🧮",
      title: "Scientific Calculator",
      type: "Personal Project",
      description:
        "A Java-based scientific calculator designed to perform mathematical and scientific calculations.",
      technologies: "Java",
      github: "https://github.com/Hanayaregal/Scientific_Calculator",
    },
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <p className="section-subtitle">MY WORK</p>
        <h2>Featured Projects</h2>
        <p>
          Some of the academic and personal projects I have
          developed while building my software engineering skills.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <span className="project-icon">{project.icon}</span>

            <p className="project-type">{project.type}</p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              <strong>Technologies:</strong>
              <p>{project.technologies}</p>
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
