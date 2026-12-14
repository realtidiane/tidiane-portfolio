import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-me">
        <h2 className="title about-title" id="about-title">
          {config.about.title}
        </h2>
        {config.about.paragraphs.map((paragraph) => (
          <p className="para" key={paragraph.slice(0, 24)}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
