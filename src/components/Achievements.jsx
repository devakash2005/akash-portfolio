import "../styles/Achievements.css";
import { FaTrophy, FaAward, FaUsers } from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: <FaTrophy />,
      title: "First Place Winner",
      subtitle: "COGNIA 2026",
      description:
        "Won First Place in the COGNIA 2026 AI Competition for developing a Deep Learning-based Pneumonia Detection system.",
    },

    {
      icon: <FaAward />,
      title: "Best AI Model Architect",
      subtitle: "COGNIA 2026",
      description:
        "Received the Best AI Model Architect award for designing an efficient DenseNet-121 architecture with high accuracy and explainable AI techniques.",
    },

    {
      icon: <FaUsers />,
      title: "Team Leader",
      subtitle: "Smart India Hackathon 2023",
      description:
        "Led the TrackMasters team during Smart India Hackathon 2023, coordinating development, presentation, and teamwork throughout the competition.",
    },
  ];

  return (
    <section id="achievements" className="achievements">
      <h2 className="section-title">Achievements</h2>

      <div className="achievement-container">
        {achievements.map((achievement, index) => (
          <div className="achievement-card" key={index}>
            <div className="achievement-icon">
              {achievement.icon}
            </div>

            <h3>{achievement.title}</h3>

            <h4>{achievement.subtitle}</h4>

            <p>{achievement.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;