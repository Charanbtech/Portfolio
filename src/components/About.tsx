import { useEffect, useRef } from "react";
import "./styles/About.css";
import { config } from "../config";

const About = () => {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      },
      { threshold: 0.2 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-section" id="about">
      <div className="about-container">

        <div className="about-image-col">
          <img
            ref={imageRef}
            src="/images/charan_about.png"
            alt="CHARAN B"
            className="about-portrait"
          />
        </div>

        <div className="about-text-col">
          <h3 className="title">{config.about.title}</h3>
          <div className="para-container">
            {Array.isArray(config.about.description) ? (
              config.about.description.map((text, i) => (
                <p key={i} className="para">
                  {text}
                </p>
              ))
            ) : (
              <p className="para">{config.about.description}</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
