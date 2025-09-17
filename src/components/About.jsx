import React, { useEffect, useRef, useState } from "react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const stats = [
    { number: "2+", label: "Years Experience" },
    { number: "10+", label: "Projects Completed" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <section id="about" ref={sectionRef} className="section bg-surface/30">
      <div className="container">
        <div className="grid space-x-5 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className={`heading-lg text-text mb-6 transition-all duration-1000 ${
                isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
              }`}
            >
              About <span className="text-gradient">DevAti</span>
            </h2>

            <div className="space-y-4 text-muted">
              <p
                className={`transition-all duration-1000 delay-200 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
                }`}
              >
                As a front-end developer, I'm passionate about crafting seamless
                and intuitive user experiences that bring designs to life. With
                a keen eye for detail and a knack for problem-solving, I excel
                in translating complex ideas into clean, efficient, and
                responsive code. Proficient in HTML, CSS, JavaScript, Typescript
                and popular frameworks like React, NextJs
              </p>

              <p
                className={`transition-all duration-1000 delay-300 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
                }`}
              >
                I'm always looking to expand my skill set and stay up-to-date
                with the latest industry trends. Whether it's building a sleek
                website, optimizing performance, or collaborating with
                cross-functional teams, I'm dedicated to delivering high-quality
                solutions that exceed expectations and delight users.
              </p>

              <p
                className={`transition-all duration-1000 delay-400 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
                }`}
              >
                My approach to development is user-centered and
                accessibility-first, ensuring that every project I work on is
                inclusive and provides value to all users regardless of their
                abilities or the devices they use.
              </p>
            </div>
          </div>

          <div
            className={`grid grid-cols-2 md:grid-cols-2 gap-8 mt-8 transition-all duration-1000 delay-500 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center bg-inherit backdrop-blur-lg px-2 py-6 min-h-32 rounded-xl border border-white/20 shadow-lg shadow-black/20"
              >
                <div className="text-2xl md:text-3xl font-bold text-gradient mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
