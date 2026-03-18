import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { config } from "../config";
import "./styles/Certificates.css";

gsap.registerPlugin(ScrollTrigger);

const Certificates = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    // Title animation
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Cards staggered animation
    if (cardsRef.current.length > 0) {
      gsap.fromTo(
        cardsRef.current,
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "elastic.out(1, 0.8)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }
  }, []);

  return (
    <section id="certificates" className="certificates-section" ref={sectionRef}>
      <h2 className="certificates-heading" ref={titleRef}>
        CERTIFICATES.
      </h2>
      <div className="certificates-grid">
        {config.certificates.slice(0, 3).map((cert, index) => (
          <a
            key={cert.id}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-card"
            data-cursor="pointer"
            ref={(el) => {
              if (el) cardsRef.current[index] = el;
            }}
          >
            <div className="cert-content">
              <div className="cert-header">
                <h3 className="cert-title">{cert.title}</h3>
                <span className="cert-date">{cert.date}</span>
              </div>
              
              <div className="cert-issuer">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {cert.issuer}
              </div>

              <p className="cert-description">{cert.description}</p>
              
              <div className="cert-footer">
                View Credential
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>
      
      <div className="certificates-cta" ref={(el) => {
        if (el) cardsRef.current[3] = el as unknown as HTMLAnchorElement;
      }}>
        <div className="see-all-certs">
          <h3>Want to see more credentials?</h3>
          <p>Explore all of my certifications and workshop achievements directly in my Google Drive.</p>
          <a 
            href="https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing"
            target="_blank"
            rel="noopener noreferrer" 
            className="see-all-btn cert-see-all-btn" 
            data-cursor="pointer"
          >
            See All Certificates →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
