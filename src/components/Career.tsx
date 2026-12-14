import "./styles/Career.css";
import { config } from "../config";

const Career = () => {
  return (
    <section className="career-section section-container" aria-labelledby="career-title">
      <div className="career-container">
        <h2 id="career-title">Parcours</h2>
        <div className="career-info">
          <div className="career-timeline" aria-hidden="true">
            <div className="career-dot"></div>
          </div>
          <ol className="career-list">
            {config.experiences.map((exp) => (
              <li key={exp.position} className="career-info-box">
                <div className="career-info-in">
                  <div className="career-role">
                    <h3>{exp.position}</h3>
                    <h4>{exp.company}</h4>
                    <p className="career-period">{exp.period}</p>
                  </div>
                  <p className="career-year" aria-hidden="true">
                    {exp.year}
                  </p>
                </div>
                {exp.description && <p>{exp.description}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Career;
