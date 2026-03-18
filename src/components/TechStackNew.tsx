import { useState, useEffect, useRef } from "react";
import "./styles/TechStackNew.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Category = "All" | "AI / ML" | "Web & Cloud" | "Backend & DB" | "Tools & Data";

interface TechItem {
  id: string;
  name: string;
  icon: string;
  url: string;
  category: Category[];
}

const techItems: TechItem[] = [
  // AI / ML
  { id: "tf", name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg", url: "https://tensorflow.org", category: ["All", "AI / ML"] },
  { id: "pt", name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg", url: "https://pytorch.org", category: ["All", "AI / ML"] },
  { id: "sl", name: "Scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg", url: "https://scikit-learn.org", category: ["All", "AI / ML"] },
  { id: "cv", name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg", url: "https://opencv.org", category: ["All", "AI / ML"] },
  { id: "hf", name: "Hugging Face", icon: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg", url: "https://huggingface.co", category: ["All", "AI / ML"] },

  // Languages & Data
  { id: "py", name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org", category: ["All", "Tools & Data"] },
  { id: "np", name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", url: "https://numpy.org", category: ["All", "Tools & Data"] },
  { id: "pd", name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", url: "https://pandas.pydata.org", category: ["All", "Tools & Data"] },
  { id: "js", name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", category: ["All", "Web & Cloud"] },
  { id: "ts", name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", url: "https://typescriptlang.org", category: ["All", "Web & Cloud"] },

  // Web & Cloud
  { id: "rt", name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev", category: ["All", "Web & Cloud"] },
  { id: "html", name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", category: ["All", "Web & Cloud"] },
  { id: "css", name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/CSS", category: ["All", "Web & Cloud"] },
  { id: "tw", name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", url: "https://tailwindcss.com", category: ["All", "Web & Cloud"] },
  { id: "fg", name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", url: "https://figma.com", category: ["All", "Web & Cloud", "Tools & Data"] },
  { id: "aws", name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", url: "https://aws.amazon.com", category: ["All", "Web & Cloud", "Backend & DB"] },

  // Backend & DB
  { id: "nd", name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", url: "https://nodejs.org", category: ["All", "Backend & DB"] },
  { id: "fk", name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg", url: "https://flask.palletsprojects.com", category: ["All", "Backend & DB"] },
  { id: "mq", name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://mysql.com", category: ["All", "Backend & DB"] },
  { id: "mg", name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://mongodb.com", category: ["All", "Backend & DB"] },
  { id: "fb", name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", url: "https://firebase.google.com", category: ["All", "Backend & DB", "Web & Cloud"] },

  // Tools
  { id: "dk", name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", url: "https://docker.com", category: ["All", "Tools & Data", "Backend & DB"] },
  { id: "gt", name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", url: "https://git-scm.com", category: ["All", "Tools & Data"] },
  { id: "gh", name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", url: "https://github.com", category: ["All", "Tools & Data"] },
  { id: "jp", name: "Jupyter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg", url: "https://jupyter.org", category: ["All", "Tools & Data", "AI / ML"] },
  { id: "vs", name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", url: "https://code.visualstudio.com", category: ["All", "Tools & Data"] },
];

const categories: Category[] = ["All", "AI / ML", "Backend & DB", "Web & Cloud", "Tools & Data"];

const TechStackNew = () => {
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  // Reset cards ref array on re-render to handle filter changes correctly if needed
  // but since techItems is static, we can just populate it once.
  
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Initial Entrance Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true
        }
      });

      tl.fromTo(".techstack-header-group", 
        { y: 60, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }
      )
      .fromTo(".filter-btn", 
        { y: 30, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 1, ease: "elastic.out(1, 0.6)" }, 
        "-=0.9"
      )
      .fromTo(".bento-card", 
        { 
          y: 60, 
          opacity: 0, 
          scale: 0.6, 
          rotationX: -40, 
          rotationY: 20,
          z: -80,
          transformOrigin: "center center -40px"
        },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1, 
          rotationX: 0, 
          rotationY: 0,
          z: 0,
          stagger: { amount: 1.2, grid: "auto", from: "center" }, 
          duration: 1.2, 
          ease: "expo.out" 
        }, 
        "-=0.8"
      );

      // 2. Background Floating Animation (Enhanced)
      gsap.to(".tech-bg-circle", {
        y: "random(-100, 100)",
        x: "random(-100, 100)",
        scale: "random(0.5, 1.5)",
        rotation: "random(-90, 90)",
        duration: "random(8, 12)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle Filtering Animation
  useEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll(".bento-card");
    
    // Smoothly animate cards based on filter
    cards.forEach((card) => {
      const isMatch = card.getAttribute("data-categories")?.includes(activeFilter);
      
      if (isMatch) {
        gsap.to(card, {
          scale: 1,
          opacity: 1,
          rotationY: 0,
          rotationX: 0,
          filter: "grayscale(0%) blur(0px)",
          duration: 0.6,
          pointerEvents: "auto",
          ease: "back.out(1.5)",
          overwrite: true
        });
      } else {
        gsap.to(card, {
          scale: 0.85,
          opacity: 0.1,
          rotationY: 15,
          rotationX: -15,
          filter: "grayscale(100%) blur(4px)",
          duration: 0.5,
          pointerEvents: "none",
          ease: "power3.inOut",
          overwrite: true
        });
      }
    });
  }, [activeFilter]);

  // 3D Tilt Effect on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card || !techItems[index].category.includes(activeFilter)) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (max 25 degrees)
    const rotateX = ((y - centerY) / centerY) * -25;
    const rotateY = ((x - centerX) / centerX) * 25;

    // Update CSS variables for glow effect
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.1,
      z: 60,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto"
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    // Reset CSS variables
    card.style.setProperty('--mouse-x', `50%`);
    card.style.setProperty('--mouse-y', `50%`);

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      z: 0,
      duration: 1,
      ease: "elastic.out(1.5, 0.4)",
      overwrite: "auto"
    });
  };

  return (
    <div className="techstack-new" ref={sectionRef}>
      {/* Decorative background elements */}
      <div className="tech-bg-circle circle-1"></div>
      <div className="tech-bg-circle circle-2"></div>
      <div className="tech-bg-circle circle-3"></div>

      <div className="techstack-content">
        <div className="techstack-header-group">
          <h2 className="techstack-header">
            <span>Tech</span> <span>Stack</span>
          </h2>
          <p className="techstack-subtitle">
            An interactive overview of the tools and technologies I use to build scalable, intelligent systems.
          </p>
        </div>
        
        <div className="techstack-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="techstack-bento-grid" ref={gridRef}>
          {techItems.map((tech, index) => {
            const isActive = tech.category.includes(activeFilter);
            return (
              <a
                key={tech.id}
                href={tech.url}
                target="_blank"
                rel="noopener noreferrer"
                ref={el => cardsRef.current[index] = el}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={() => handleMouseLeave(index)}
                className={`bento-card ${isActive ? "active-card" : "inactive-card"}`}
                data-categories={tech.category.join(",")}
                title={tech.name}
              >
                <div className="bento-card-inner">
                  <div className="bento-logo-wrapper">
                    <img src={tech.icon} alt={tech.name} loading="lazy" />
                  </div>
                  <span className="bento-name">{tech.name}</span>
                </div>
                {/* Glow effect on active card hover handled by CSS or GSAP */}
                <div className="card-glow"></div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;

