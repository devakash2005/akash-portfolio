import "../styles/Education.css";


function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      college: "The Gandhigram Rural Institute (GRI)",
      year: "2025 - 2027",
      score: "Current CGPA: 9.0",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      college: "GTN Arts College",
      year: "2022 - 2025",
      score: "Percentage: 85%",
    },
  ];

  return (
    <section id="education" className="education">

      <h2 className="section-title">Education</h2>

      <div className="education-container">

        {education.map((item, index) => (
          <div className="education-card" key={index}>

            <div className="education-year">
              {item.year}
            </div>

            <h3>{item.degree}</h3>

            <h4>{item.college}</h4>

            <p>{item.score}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Education;