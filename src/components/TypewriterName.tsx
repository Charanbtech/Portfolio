import { useState, useEffect } from "react";

const NAMES = [
  "CHARAN B",     // English
  "சரண் பா",       // Tamil
  "चरण बी",       // Hindi
  "ചരണ് ബി",      // Malayalam
  "చరణ్ బి",      // Telugu
  "ಚರಣ್ ಬಿ"       // Kannada
];

const TypewriterName = () => {
  const [currentNameIndex, setCurrentNameIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer: number;
    
    const handleType = () => {
      const fullText = NAMES[currentNameIndex];
      
      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50); // Delete speed
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100); // Typing speed
      }

      if (!isDeleting && currentText === fullText) {
        // Pause before deleting
        timer = window.setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        // Move to next language
        setCurrentNameIndex((prev) => (prev + 1) % NAMES.length);
        // Pause before typing next word
        timer = window.setTimeout(() => {}, 500);
      } else {
        timer = window.setTimeout(handleType, typingSpeed);
      }
    };

    // Need a slight initial delay before starting the loop so initial loading animation can play
    timer = window.setTimeout(handleType, currentText === "" && !isDeleting ? 500 : typingSpeed);
    
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentNameIndex, typingSpeed]);

  return (
    <h1 className="typewriter-name" style={{ margin: 0 }}>
      {currentText || "\u00A0"}
    </h1>
  );
};

export default TypewriterName;
