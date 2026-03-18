import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { config } from "../config";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const isMobile = window.innerWidth <= 768;
    let translateX: number = 0;
    let timeline: gsap.core.Timeline | null = null;

    if (!isMobile) {
      function setTranslateX() {
        const box = document.getElementsByClassName("work-box");
        if (box.length === 0) return;
        const rectLeft = document
          .querySelector(".work-container")!
          .getBoundingClientRect().left;
        const rect = box[0].getBoundingClientRect();
        const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
        const padding: number =
          parseInt(window.getComputedStyle(box[0]).padding) / 2;
        translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
      }

      setTranslateX();

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: `+=${translateX}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          id: "work",
          invalidateOnRefresh: true,
          toggleClass: "work-section-active",
        },
      });

      timeline.to(".work-flex", {
        x: -translateX,
        ease: "none",
      });
    }

    // ── Individual Box Animations (Entrance effects) ──
    const boxes = section.querySelectorAll<HTMLElement>(
      ".work-box:not(.work-box-cta)"
    );
    boxes.forEach((box: HTMLElement) => {
      const img = box.querySelector(".work-image-in");
      const number = box.querySelector(".work-title h3");
      const title = box.querySelector(".work-title div");
      const tools = box.querySelectorAll(".work-info > h4, .work-info > p");

      if (!isMobile && timeline) {
        // Entrance animation for content within each box tied to horizontal scroll timeline
        timeline.fromTo(
          [number, title, tools],
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: box,
              containerAnimation: timeline, // Link to horizontal scroll
              start: "left 80%",
              end: "left 20%",
              scrub: true,
            },
          },
          0
        );

        if (img) {
          timeline.fromTo(
            img,
            { scale: 0.8, opacity: 0.5 },
            {
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: box,
                containerAnimation: timeline,
                start: "left 90%",
                end: "left 50%",
                scrub: true,
              },
            },
            0
          );
        }
      } else {
        // Standard vertical scroll trigger entrance animation for mobile devices
        gsap.fromTo(
          [number, title, tools],
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: box,
              start: "top 85%",
            },
          }
        );
        box.classList.add('work-section-active'); // Force corners to show on mobile
      }
    });

    // Refresh ScrollTrigger after layout settles
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      if (timeline) timeline.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.id === "work" || st.vars.containerAnimation === timeline || !st.vars.containerAnimation) {
          // kill everything created here safely
          if (st.trigger && section.contains(st.trigger as Node)) {
             st.kill();
          }
        }
      });
    };
  }, []);
  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {config.projects.slice(0, 5).map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.technologies}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
          {/* See All Works Button */}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Explore all of my projects and creations</p>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                See All Works →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
