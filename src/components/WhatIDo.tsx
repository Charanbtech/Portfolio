import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { config } from "../config";

gsap.registerPlugin(ScrollTrigger);

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // ── Gather all animated elements ──
    const border1SVGs = Array.from(
      section.querySelectorAll<SVGSVGElement>(".what-border1 svg")
    );
    const border2SVGs = Array.from(
      section.querySelectorAll<SVGSVGElement>(".what-border2 svg")
    );
    const contentIns = Array.from(
      section.querySelectorAll<HTMLElement>(".what-content-in")
    );

    // ── Reset everything to invisible initial state ──
    const resetAll = () => {
      // Horizontal border lines: collapsed at center (scaleX = 0)
      gsap.set(border1SVGs, {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "50% 50%", // grow outward from center
      });
      // Vertical border lines: collapsed at center (scaleY = 0)
      gsap.set(border2SVGs, {
        scaleY: 0,
        opacity: 0,
        transformOrigin: "50% 50%", // grow outward from center
      });
      // Text: invisible
      gsap.set(contentIns, { opacity: 0 });
      // Corner brackets: hidden
      section.classList.remove("what-corners-in");
    };

    // ── Play the full entrance animation ──
    const playEntrance = () => {
      // Always reset first so it's clean on repeat
      resetAll();

      const tl = gsap.timeline();

      // STEP 1 — Grid lines grow from center outward (horizontal + vertical together)
      tl.to(border1SVGs, {
        scaleX: 1,
        opacity: 0.35,
        duration: 1.3,
        ease: "power2.inOut",
      });
      tl.to(
        border2SVGs,
        {
          scaleY: 1,
          opacity: 0.35,
          duration: 1.3,
          ease: "power2.inOut",
        },
        "<" // start at the same time as border1
      );

      // STEP 2 — Corner brackets snap in at 70% of the grid draw
      tl.call(
        () => section.classList.add("what-corners-in"),
        [],
        "<+=0.9"
      );

      // STEP 3 — Text blinks exactly 2 times then locks on permanently
      // Blink 1 ON
      tl.to(contentIns, { opacity: 1, duration: 0.07, ease: "none" }, "+=0");
      // Blink 1 OFF
      tl.to(contentIns, { opacity: 0, duration: 0.07, ease: "none" });
      // Blink 2 ON
      tl.to(contentIns, { opacity: 1, duration: 0.07, ease: "none" });
      // Blink 2 OFF
      tl.to(contentIns, { opacity: 0, duration: 0.07, ease: "none" });
      // Final: stay on
      tl.to(contentIns, { opacity: 1, duration: 0.15, ease: "none" });
    };

    // ── Set initial hidden state ──
    resetAll();

    // ── ScrollTrigger: replays every time the section enters the viewport ──
    ScrollTrigger.create({
      trigger: section,
      start: "top 72%",    // fire when top of section is 72% down viewport
      end: "bottom 10%",   // reset when bottom of section exits from top
      onEnter: playEntrance,       // scrolling into section from top
      onEnterBack: playEntrance,   // scrolling back into section from below
      onLeave: resetAll,           // scrolled past section downward
      onLeaveBack: resetAll,       // scrolled past section upward
    });

    // ── Touch devices: swap hover for click ──
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }

    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () =>
            handleClick(container)
          );
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO" ref={sectionRef}>
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            &nbsp;I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      <div className="what-box">
        <div className="what-box-in">

          {/* ── Vertical outer side lines (left & right edges of the whole group) ── */}
          <div className="what-border2">
            <svg width="100%" height="100%" preserveAspectRatio="none">
              <line
                x1="1" y1="0" x2="1" y2="100%"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="7,7"
              />
              <line
                x1="99%" y1="0" x2="99%" y2="100%"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          {/* ── Card 1: AI & DATA ── */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            {/* Top + bottom dashed lines for this card */}
            <div className="what-border1">
              <svg width="100%" height="100%" preserveAspectRatio="none">
                <line
                  x1="0" y1="1" x2="100%" y2="1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0" y1="99%" x2="100%" y2="99%"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>{config.skills.aiData.title}</h3>
              <h4>{config.skills.aiData.description}</h4>
              <p>{config.skills.aiData.details}</p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                {config.skills.aiData.tools.map((tool, index) => (
                  <div key={index} className="what-tags">{tool}</div>
                ))}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* ── Card 2: FULL-STACK ── */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            {/* Only bottom dashed line (top shared with card 1's bottom) */}
            <div className="what-border1">
              <svg width="100%" height="100%" preserveAspectRatio="none">
                <line
                  x1="0" y1="99%" x2="100%" y2="99%"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>{config.skills.fullStack.title}</h3>
              <h4>{config.skills.fullStack.description}</h4>
              <p>{config.skills.fullStack.details}</p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                {config.skills.fullStack.tools.map((tool, index) => (
                  <div key={index} className="what-tags">{tool}</div>
                ))}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* ── Card 3: CV & EMBEDDED ── */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 2)}
          >
            {/* Only bottom dashed line */}
            <div className="what-border1">
              <svg width="100%" height="100%" preserveAspectRatio="none">
                <line
                  x1="0" y1="99%" x2="100%" y2="99%"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>{config.skills.computerVision.title}</h3>
              <h4>{config.skills.computerVision.description}</h4>
              <p>{config.skills.computerVision.details}</p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                {config.skills.computerVision.tools.map((tool, index) => (
                  <div key={index} className="what-tags">{tool}</div>
                ))}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);
    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
