import React from 'react';
import { Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Attendance Management System',
      description: 'Developed a full-stack attendance management system with real-time attendance tracking and reporting.',
      technologies: ['Java Spring Boot', 'React', 'MySQL', 'REST APIs'],
      image: '📊',
      features: ['Attendance tracking and management', 'Secure REST APIs', 'Role-based access control', 'Frontend-backend integration', 'Responsive user interface'],
      
      github: 'https://github.com/rajr2005/Attendance-Management'
    },
    {
      title: 'Institute Video Management System',
      description: 'Developed a multi-role institute video management platform for organizing and managing educational video content.',
      technologies: ['Python', 'Django', 'MySQL', 'React.js'],
      image: '🎥',
      features: ['Admin, Teacher and Student roles', 'Role-based permissions', 'Secure video uploads', 'Subject-wise video categorization', 'Controlled video access'],
      
      github: 'https://github.com/rajr2005/Institute-Video-Management'
    },
    {
      title: 'API Creator (MockAPI)',
      description: 'Built a dynamic API mocking tool that allows developers to simulate API endpoints for frontend and backend testing.',
      technologies: ['Java', 'Spring Boot', 'REST API'],
      image: '⚙️',
      features: ['Dynamic API endpoint creation', 'Flexible request and response handling', 'Support for multiple HTTP methods', 'Custom response payloads', 'Frontend development without waiting for backend readiness'],
      
      github: 'https://github.com/rajr2005/Api-Creator'
    },
    {
      title: 'Sales Data Analysis and Insights Dashboard',
      description: 'Analyzed sales datasets to identify business trends, revenue patterns and top-performing product categories.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
      image: '📈',
      features: ['Data cleaning and preprocessing', 'Exploratory Data Analysis', 'Revenue trend analysis', 'Seasonal pattern identification', 'KPI visualization', 'Business insights and reporting']
    },
    {
      title: 'Student Performance and Attendance Analytics',
      description: 'Developed an analytics pipeline to study student attendance and academic performance.',
      technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      image: '🎓',
      features: ['Student attendance analysis', 'Academic performance analysis', 'Trend identification', 'Summary statistics', 'Visual reports', 'Identification of potentially at-risk students']
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Featured Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="project-header">
                <div className="project-icon">{project.image}</div>
                <h3>{project.title}</h3>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-features">
                <h4>Key Features:</h4>
                <ul>
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-badge">{tech}</span>
                ))}
              </div>

              {project.github && (
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" title="GitHub">
                    <Github size={18} />
                    <span>GitHub</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="more-projects fade-in-up" style={{ marginTop: '3rem' }}>
          <p>Browse more of my work on GitHub</p>
          <a href="https://github.com/rajr2005" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Visit GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
