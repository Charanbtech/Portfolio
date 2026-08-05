import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  useEffect(() => {
    const contactTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 85%",
        toggleActions: "play none none reverse", // Replays when scrolled into view
      },
    });

    // 1. Animate outer container popped in
    contactTimeline.fromTo(".contact-container", 
      { opacity: 0, y: 80, scale: 0.95, rotationX: 10 },
      { opacity: 1, y: 0, scale: 1, rotationX: 0, duration: 1.2, ease: "expo.out", transformOrigin: "bottom center" }
    )
    // 2. Animate title with a blur reveal
    .fromTo(".contact-section h3",
      { opacity: 0, y: 40, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" },
      "-=0.8"
    )
    // 3. Animate contact boxes with stagger
    .fromTo(".contact-box",
      { opacity: 0, y: 40, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.5)" },
      "-=0.6"
    );

    return () => {
      contactTimeline.kill();
    };
  }, []);

  return (
    <div className="contact-section" id="contact">
      <div className="contact-container">
        <h3>{config.developer.fullName}</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href={`mailto:${config.contact.email}?subject=Connecting%20Regarding%20Portfolio&body=I%20explored%20your%20portfolio%20and%20was%20impressed%20by%20your%20work.%0A%0AI%20would%20love%20to%20connect%20regarding%20a%20potential%20project%20or%20role.`} data-cursor="disable">
                {config.contact.email}
              </a>
            </p>
            <h4>Location</h4>
            <p>
              <span>{config.social.location}</span>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href={config.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href={config.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href={config.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
            <a
              href={`mailto:${config.contact.email}?subject=Connecting%20Regarding%20Portfolio&body=I%20explored%20your%20portfolio%20and%20was%20impressed%20by%20your%20work.%0A%0AI%20would%20love%20to%20connect%20regarding%20a%20potential%20project%20or%20role.`}
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{config.developer.fullName}</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
