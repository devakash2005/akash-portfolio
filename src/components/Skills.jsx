import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaCode,
} from "react-icons/fa";

import {
  SiMongodb,
  SiPostman,
} from "react-icons/si";

import "../styles/Skills.css";

function Skills() {
  const frontend = [
    { name: "HTML", icon: <FaHtml5 color="#E34F26" /> },
    { name: "CSS", icon: <FaCss3Alt color="#1572B6" /> },
    { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
    { name: "React", icon: <FaReact color="#61DAFB" /> },
  ];

  const programming = [
    { name: "Python", icon: <FaPython color="#3776AB" /> },
    { name: "Java", icon: <FaJava color="#f89820" /> },
  ];

  const tools = [
    { name: "Git", icon: <FaGitAlt color="#F05032" /> },
    { name: "GitHub", icon: <FaGithub /> },
    { name: "VS Code", icon: <FaCode color="#007ACC" /> },
    { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },
    { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
    { name: "Postman", icon: <SiPostman color="#FF6C37" /> },
  ];

  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title">My Skills</h2>

      <h3 className="category-title">Frontend</h3>
      <div className="skills-grid">
        {frontend.map((skill, index) => (
          <div className="skill-box" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>

      <h3 className="category-title">Programming Languages</h3>
      <div className="skills-grid">
        {programming.map((skill, index) => (
          <div className="skill-box" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>

      <h3 className="category-title">Tools & Technologies</h3>
      <div className="skills-grid">
        {tools.map((tool, index) => (
          <div className="skill-box" key={index}>
            <div className="skill-icon">{tool.icon}</div>
            <p>{tool.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;