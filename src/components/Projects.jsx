import React, { useEffect, useRef, useState } from "react";
import ProjectModal from "./ProjectModal";

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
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

  const projects = [
    {
      id: 1,
      title: "Cathys Closet",
      description:
        "I developed a fully responsive product catalog and shopping cart that seamlessly initiates orders via WhatsApp, catering to the client's preferred payment and communication channel. The project also features a comprehensive admin dashboard for real-time inventory, order, and customer management.",
      image: "/projects/cathys-closet.png",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      github: "https://github.com/iBabs/cathys-closet",
      demo: "https://cathy-closets.vercel.app/",
      fullDescription:
        "A comprehensive e-commerce platform built with modern technologies. Features include user authentication, product catalog, shopping cart, secure payment processing with Stripe, order management, and a complete admin dashboard for inventory and order management.",
      features: [
        "User authentication and profiles",
        "Product catalog with search and filters",
        "Shopping cart and wishlist",
        "Secure payment processing",
        "Order tracking and history",
        "Admin dashboard",
        "Real-time inventory updates",
        "Responsive design",
      ],
    },
    {
      id: 2,
      title: "Biz-M",
      description:
        "Developed a comprehensive business management dashboard frontend with multi-role authentication system. The platform features separate interfaces for administrators, staff, and customers with role-specific functionalities including inventory management, sales tracking, customer management, and business analytics.",
      image: "/projects/biz-m.png",
      tags: ["React", "Firebase", "Material-UI", "Chart.js"],
      github: "https://github.com/atiboy-fr/BizM",
      demo: "https://biz-m.vercel.app/",
      fullDescription:
        "A comprehensive task management application designed for teams. Built with React and Firebase, it offers real-time collaboration, project tracking, and detailed analytics to help teams stay organized and productive.",
      features: [
        "Real-time collaboration",
        "Project and task organization",
        "Team member management",
        "Progress tracking",
        "Analytics dashboard",
        "File attachments",
        "Deadline notifications",
        "Mobile responsive",
      ],
    },
    {
      id: 3,
      title: "Tickhub",
      description:
        "Designed and developed a frontend based event ticketing web application that allows users to discover, explore, and purchase tickets for local events. The platform features a sleek, responsive interface for users and a comprehensive management system for event organizers.",
      image: "/projects/tickhub.png",
      tags: ["React", "Weather API", "Charts", "Geolocation"],
      github: "https://github.com/atiboy-fr/tickhub",
      demo: "https://tickhub.vercel.app/",
      fullDescription:
        "An elegant weather dashboard that provides detailed weather information with beautiful visualizations. Features location-based forecasts, interactive weather maps, and customizable weather alerts.",
      features: [
        "Current weather conditions",
        "7-day forecast",
        "Interactive weather maps",
        "Location-based updates",
        "Weather alerts",
        "Historical data charts",
        "Multiple unit systems",
        "Offline support",
      ],
    },
  ];

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" ref={sectionRef} className="section bg-surface/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2
              className={`heading-lg text-text mb-4 transition-all duration-1000 ${
                isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
              }`}
            >
              What I have Been Upto
            </h2>
            <p
              className={`text-muted max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
                isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
              }`}
            >
              A collection of projects that showcase my skills and passion for
              creating meaningful digital experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`card card-hover transition-all duration-1000 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
                }`}
                style={{ animationDelay: `${(index + 1) * 150}ms` }}
                onClick={() => openProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${project.title}`}
              >
                {/* Project Image */}
                <div className="w-full h-56 object-cover object-center bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center text-6xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 rounded-lg"
                  />
                </div>

                {/* Project Info */}
                <div>
                  <h3 className="heading-sm text-text mb-2">{project.title}</h3>
                  <p className="text-muted text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Tags 
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-bg text-primary text-xs rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-1 bg-bg text-muted text-xs rounded-md">
                        +{project.tags.length - 3} more
                      </span>
                    )} 
                  </div> */}

                  {/* Action Links */}
                  <div className="flex justify-center items-center gap-6">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-primary transition-colors duration-300 text-sm"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      GitHub →
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-accent transition-colors duration-300 text-sm"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${project.title} live demo`}
                    >
                      Live Demo →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* View More Button */}
          <div
            className={`text-center mt-12 transition-all duration-1000 delay-1000 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"
            }`}
          >
            <a
              href="https://github.com/atiboy-fr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              aria-label="View all projects on GitHub"
            >
              My Github
            </a>
          </div>
        </div>
      </section>

      {/* Project Modal 
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeProject} />
      )}
        */}
    </>
  );
};

export default Projects;
