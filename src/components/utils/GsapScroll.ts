import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function setAllTimeline() {
  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-info", // Target the inner container with accurate physical height
      start: "top 50%", 
      end: "bottom 55%",
      scrub: 1.5,
      invalidateOnRefresh: true,
    },
  });

  careerTimeline
    .fromTo(
      ".career-timeline-progress",
      { height: "0%" },
      { height: "100%", duration: 1, ease: "none" },
      0
    )
    .fromTo(
      ".career-progress-dot",
      { top: "0%" },
      { top: "100%", duration: 1, ease: "none" },
      0
    )
    .fromTo(
      ".career-timeline-track",
      { opacity: 0 },
      { opacity: 1, duration: 0.2 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" },
      0
    );

  if (window.innerWidth > 1024) {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: "5%", duration: 0.5, delay: 0.2 },
      0
    );
  }
}
