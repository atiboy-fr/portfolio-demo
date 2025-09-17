import React, { useEffect, useRef, useState } from 'react';

const Blog = () => {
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

  const blogPosts = [
    {
      id: 1,
      title: 'Building Accessible React Components',
      excerpt: 'Learn how to create React components that are accessible to all users, including those with disabilities.',
      date: '2024-03-15',
      readTime: '5 min read',
      tags: ['React', 'Accessibility', 'Frontend'],
      image: '♿'
    },
    {
      id: 2,
      title: 'Modern CSS Grid Techniques',
      excerpt: 'Explore advanced CSS Grid layouts and learn how to create responsive designs without media queries.',
      date: '2024-03-10',
      readTime: '8 min read',
      tags: ['CSS', 'Grid', 'Responsive'],
      image: '🎨'
    },
    {
      id: 3,
      title: 'State Management in React 2024',
      excerpt: 'A comprehensive guide to choosing the right state management solution for your React application.',
      date: '2024-03-05',
      readTime: '12 min read',
      tags: ['React', 'State Management', 'Redux'],
      image: '⚛️'
    }
  ];

  return (
    <section id="blog" ref={sectionRef} className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 
            className={`heading-lg text-text mb-4 transition-all duration-1000 ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
            }`}
          >
            Latest <span className="text-gradient">Blog Posts</span>
          </h2>
          <p 
            className={`text-muted max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
            }`}
          >
            Thoughts, tutorials, and insights about web development, design, and technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`card card-hover transition-all duration-1000 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
              }`}
              style={{ animationDelay: `${(index + 1) * 200}ms` }}
            >
              {/* Post Image */}
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center text-4xl">
                {post.image}
              </div>

              {/* Post Meta */}
              <div className="flex items-center justify-between text-xs text-muted mb-3">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
                <span>{post.readTime}</span>
              </div>

              {/* Post Content */}
              <h3 className="heading-sm text-text mb-3 hover:text-primary transition-colors duration-300">
                <a href="#" className="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface rounded">
                  {post.title}
                </a>
              </h3>
              
              <p className="text-muted text-sm mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-bg text-primary text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Read More */}
              <a
                href="#"
                className="text-primary hover:text-accent transition-colors duration-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface rounded"
              >
                Read more →
              </a>
            </article>
          ))}
        </div>

        {/* Coming Soon Message */}
        <div 
          className={`text-center mt-12 transition-all duration-1000 delay-800 ${
            isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="card max-w-md mx-auto">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-text mb-2">Blog Coming Soon</h3>
            <p className="text-muted text-sm mb-4">
              I'm working on creating valuable content about web development, 
              design patterns, and industry insights.
            </p>
            <button className="btn-secondary" disabled>
              Subscribe for Updates
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;