import { useEffect, useRef, useState } from "react";
import GraphicElements from "../components/landing/GraphicElements";
import MainHeader from "../components/landing/MainHeader";
import FirstSection from "../components/landing/FirstSection";
import SecondSection from "../components/landing/SecondSection";

export function Landing() {
  const [myTheme, setMyTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  //   *******************
  const [scrollProgress, setScrollProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = 350;
      const progress = Math.min(window.scrollY / maxScroll, 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  //   *******************
  const secondSectionRef = useRef(null);
  const [isSecondSection, setIsSecondSection] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = 350;
      const progress = Math.min(window.scrollY / maxScroll, 1);
      setScrollProgress(progress);
      setIsSecondSection(window.scrollY >= maxScroll - 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggleScroll = () => {
    const targetScroll = 350;
    window.scrollTo({
      top: isSecondSection ? 0 : targetScroll,
      behavior: "smooth",
    });
  };
  //   *******************
  useEffect(() => {
    const root = document.documentElement;
    if (myTheme === "dark") {
      root.classList.add("dark");
    } else { root.classList.remove("dark"); }

    localStorage.setItem("theme", myTheme);
  }, [myTheme]);

  const toggleTheme = () => {
    setMyTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <div className={`relative ${myTheme === "light" ? "bg-[#F2F4FF]" : "bg-[#01030F]"}`}>
        <div className="fixed top-0 left-0 w-full h-screen">
          <GraphicElements myTheme={myTheme} handleToggleScroll={handleToggleScroll} isSecondSection={isSecondSection} scrollProgress={scrollProgress} />

          <div className="pt-[40px] pb-[40px] md:pb-[142px] flex flex-col min-h-full">
            <MainHeader myTheme={myTheme} toggleTheme={toggleTheme} />
            {scrollProgress < 0.7 ?
              (<FirstSection myTheme={myTheme} containerRef={containerRef} scrollProgress={scrollProgress} mousePos={mousePos} setMousePos={setMousePos} />) :
              (<SecondSection myTheme={myTheme} secondSectionRef={secondSectionRef} scrollProgress={scrollProgress} />)}
          </div>
        </div>
        <div className="h-[165vh]" />
      </div>
    </>
  );
}