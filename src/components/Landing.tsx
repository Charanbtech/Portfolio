import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import TypewriterName from "./TypewriterName";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-content-left">
            <div className="landing-intro">
              <TypewriterName />
            </div>
            <div className="landing-info">
              <h2 className="landing-info-h2">
                AI / ML Engineer | Deep Learning | Computer Vision | Full-Stack AI Systems
              </h2>
              <p className="landing-tagline">
                Building scalable, production-ready intelligent systems with expertise in NLP, Computer Vision, and real-time ML pipelines.
              </p>
            </div>
          </div>

          <div className="landing-content-right">
            <img
              src="/images/new_hero.png"
              alt="CHARAN B Portrait"
              className="hero-portrait"
            />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
