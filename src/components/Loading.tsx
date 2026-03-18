import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

const Loading = () => {
  const { setIsLoading, isMainMounted } = useLoading();
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    // Only set loaded once the main container is mounted
    if (isMainMounted) {
      const timer = setTimeout(() => {
        setIsLoaded(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isMainMounted]);

  // Auto-transition to portfolio
  useEffect(() => {
    if (isLoaded && !clicked) {
      const autoClickTimer = setTimeout(() => {
        setClicked(true);
      }, 100); // 100ms delay on Welcome screen before auto transitioning
      return () => clearTimeout(autoClickTimer);
    }
  }, [isLoaded, clicked]);

  // When the button clicks (whether user or auto-transition), trigger the app start sequence
  useEffect(() => {
    if (clicked) {
      import("./utils/initialFX").then((module) => {
        if (module.initialFX) {
          module.initialFX();
        }
        // Wait for the button animation to fly off screen, then unmount the overlay
        setTimeout(() => {
          setIsLoading(false);
        }, 900);
      });
    }
  }, [clicked, setIsLoading]);

  return (
    <>
      <div className="loading-screen">
        <div className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}>
          <div className={`loading-button loading-complete`}>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;


