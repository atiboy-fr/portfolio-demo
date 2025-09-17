import React, { useEffect, useRef } from 'react';

const ProjectModal = ({ project, onClose }) => {
  const modalRef = useRef(null);
  const firstFocusableRef = useRef(null);
  const lastFocusableRef = useRef(null);

  useEffect(() => {
    // Focus management for accessibility
    if (firstFocusableRef.current) {
      firstFocusableRef.current.focus();
    }

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Handle escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  // Focus trap
  const handleTabKey = (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusableRef.current) {
          e.preventDefault();
          lastFocusableRef.current?.focus();
        }
      } else {
        if (document.activeElement === lastFocusableRef.current) {
          e.preventDefault();
          firstFocusableRef.current?.focus();
        }
      }
    }
  };

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-sm animate-fade-in-up"
      onClick={handleBackdropClick}
      onKeyDown={handleTabKey}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div className="bg-surface border border-surface rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-bg">
          <h2 id="modal-title" className="heading-md text-text">
            {project.title}
          </h2>
          <button
            ref={firstFocusableRef}
            onClick={onClose}
            className="p-2 text-muted hover:text-text transition-colors duration-300 rounded-lg hover:bg-bg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface"
            aria-label="Close project details"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Project Image */}
            <div>
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center text-8xl mb-6">
                {project.image}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-bg text-primary text-sm rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 text-center"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  View Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 text-center"
                  aria-label={`View ${project.title} live demo`}
                >
                  Live Demo
                </a>
              </div>
            </div>

            {/* Project Details */}
            <div>
              <h3 className="heading-sm text-text mb-4">About This Project</h3>
              <p id="modal-description" className="text-muted mb-6 leading-relaxed">
                {project.fullDescription}
              </p>

              <h4 className="text-lg font-semibold text-text mb-4">Key Features</h4>
              <ul className="space-y-2 text-muted">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-bg flex justify-end">
          <button
            ref={lastFocusableRef}
            onClick={onClose}
            className="btn-secondary"
            aria-label="Close project details"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;