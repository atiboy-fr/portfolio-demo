import { Code, Code2, Laptop, Server, Wrench } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const Skills = () => {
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

  const skillCategories = [
    {
      title: "Frontend",
      icon: <Code2 size={30} />,
      skills: [
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "React", level: 90 },
        { name: "JavaScript", level: 95 },
        { name: "TypeScript", level: 85 },
        { name: "Next Js", level: 80 },
        { name: "Solid Js", level: 50 },
      ],
    },
    {
      title: "Backend",
      icon: <Server size={30} />,
      skills: [
        { name: "Node.js", level: 65 },
        { name: "Express.js", level: 40 },
        { name: "MongoDB", level: 70 },
        { name: "REST APIs", level: 70 },
        { name: "Firebase", level: 70 },
      ],
    },
    {
      title: "Tools & Others",
      icon: <Wrench size={30} />,
      skills: [
        { name: "Git", level: 90 },
        { name: "Vitest", level: 70 },
        { name: "Figma", level: 85 },
        { name: "SEO", level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" ref={sectionRef} className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2
            className={`heading-lg text-text mb-4 transition-all duration-1000 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            Technical <span className="text-gradient">Skills</span>
          </h2>

          <p
            className={`text-muted max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            I specialize in transforming concepts into functional digital
            experiences through a carefully curated technology stack.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`card card-hover transition-all duration-1000 ${
                isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
              }`}
              style={{ animationDelay: `${(categoryIndex + 1) * 200}ms` }}
            >
              <div className="text-center mb-6">
                <div
                  className="text-4xl flex justify-center mb-3"
                  role="img"
                  aria-label={category.title}
                >
                  {category.icon}
                </div>
                <h3 className="heading-sm text-text">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="skill-item">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-text font-medium">
                        {skill.name}
                      </span>
                      <span className="text-muted text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-bg rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1500 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: `${
                            (categoryIndex * 6 + skillIndex) * 100 + 500
                          }ms`,
                        }}
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label={`${skill.name} skill level: ${skill.level}%`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional skills as chips */}
        <div
          className={`mt-12 text-center transition-all duration-1000 delay-1000 ${
            isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
          }`}
        ></div>
      </div>
    </section>
  );
};

export default Skills;
