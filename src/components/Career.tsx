import { useEffect, useRef } from "react";
import "./styles/Career.css";
import { config } from "../config";
import { setAllTimeline } from "./utils/GsapScroll";
import gsap from "gsap";

const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  if (period.includes(" - ")) {
    return period.split(" - ")[0]; // Show start year for ranges
  }
  return period; // Single year like "2021"
};

const Career = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wrap in gsap.context for React 18 strict mode cleanup
    const ctx = gsap.context(() => {
      setAllTimeline();
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div className="career-section section-container" ref={containerRef}>
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        
        <div className="career-info">
          {/* Static dull track line sitting behind */}
          <div className="career-timeline-track"></div>
          
          {/* Active colored track line that grows with scroll */}
          <div className="career-timeline-progress"></div>
          
          {/* The independent moving dot */}
          <div className="career-progress-dot"></div>

          {config.experiences.map((exp, index) => (
            <div key={index} className="career-info-box">
              {/* Static node representing exactly where this item is on the timeline */}
              <div className="career-timeline-node"></div>
              
              <div className="career-info-in">
                <h3>{getDisplayYear(exp.period)}</h3>
                <div className="career-role">
                  <h4>{exp.position}</h4>
                  <h5>{exp.company}</h5>
                </div>
              </div>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
