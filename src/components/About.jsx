import "../styles/About.css";

function About() {
  return (
    <section id="about" className="about">

      <h2 className="section-title">About Me</h2>

      <p className="about-text">
        I'm <strong>Akash</strong>, a Master of Computer Applications (MCA)
        student with a strong interest in Frontend Development, Artificial
        Intelligence, and Machine Learning. I enjoy building responsive web
        applications using React and continuously improving my technical skills
        through real-world projects and competitions. My goal is to become a
        skilled Full Stack Developer while creating innovative solutions that
        make a positive impact.
      </p>

      <div className="about-cards">

        <div className="about-card">
          <h3>5+</h3>
          <p>Projects Completed</p>
        </div>

        <div className="about-card">
          <h3>8+</h3>
          <p>Technologies Learned</p>
        </div>

        <div className="about-card">
          <h3>7+</h3>
          <p>Certificates Earned</p>
        </div>

        <div className="about-card">
          <h3>1st</h3>
          <p>COGNIA 2026 AI Competition</p>
        </div>

      </div>

    </section>
  );
}

export default About;