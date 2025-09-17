import React, { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center section"
    >
      <div className="container text-center">
        <div className="max-w-4xl mx-auto">
          <h1
            className={`heading-xl text-text mb-6 transition-all duration-1000 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            Hi, I'm <span className="text-gradient animate-float">Atau</span>
          </h1>
          <p
            className={`text-xl md:text-2xl text-muted mb-8 max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-gradient animate-float">
              Frontend Developer
            </span>{" "}
            crafting innovative solutions with modern web technologies.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-400 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="btn-primary"
              aria-label="View my projects"
            >
              My Projects
            </button>

            <button
              onClick={() =>
                window.open("./assets/Abdullah Atau Resume , PDF.pdf")
              }
              className="btn-secondary"
              aria-label="My Resume"
            >
              My Resume
            </button>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float delay-1000"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
