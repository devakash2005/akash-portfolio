import portfolioImg from "../assets/projects/portfolio.png";
import weatherImg from "../assets/projects/weather.png";
import pneumoniaImg from "../assets/projects/pneumonia.png";
import "../styles/Projects.css";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      image: portfolioImg,
      description:
        "A responsive personal portfolio website built using React. It showcases my skills, projects, and contact information.",
      tech: ["React", "CSS", "Responsive"],
      github: "https://github.com/yourusername/portfolio",
      live: "https://yourportfolio.vercel.ap",
    },

    {
      title: "Weather App",
      image: weatherImg,
      description:
        "A weather application that displays real-time weather information using the OpenWeather API.",
      tech: ["React", "API", "CSS"],
      github: "https://github.com/yourusername/weather-app",
      live: "https://weather.vercel.app",
    },

    {
      title: "Pneumonia Detection",
      image: pneumoniaImg,
      description:
        "A Deep Learning project that detects pneumonia from chest X-ray images using TensorFlow and CNN models.",
      tech: ["Python", "TensorFlow", "OpenCV"],
      github: "https://github.com/yourusername/pneumonia",
      live: "#",
    },
  ];

  return (
    <section id="projects" className="projects">

      <h2 className="section-title">My Projects</h2>

      <div className="project-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((item, i) => (
                <span className="tech-badge" key={i}>
                  {item}
                </span>
              ))}
            </div>

            <div className="project-buttons">

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;