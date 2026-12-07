import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    { category: 'Programming Languages', skills: ['Java', 'Python', 'JavaScript (ES6+)', 'C', 'C++'] },
    { category: 'Frameworks and Libraries', skills: ['Spring Boot', 'Spring MVC', 'Django', 'React.js', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
    { category: 'Frontend Development', skills: ['HTML5', 'CSS3', 'Responsive Web Design', 'Cross-Browser Compatibility'] },
    { category: 'Backend and API Development', skills: ['RESTful API Design', 'MVC Architecture', 'Microservices', 'Postman'] },
    { category: 'Database', skills: ['MySQL', 'SQL', 'Database Design', 'Query Optimization', 'Stored Procedures'] },
    { category: 'Security and Authentication', skills: ['OAuth 2.0', 'JWT', 'Bearer Tokens', 'API Keys', 'Role-Based Access Control'] },
    { category: 'Data Analytics', skills: ['Data Cleaning', 'Data Preprocessing', 'Exploratory Data Analysis (EDA)', 'Statistical Analysis', 'Data Interpretation', 'KPI Reporting', 'Data Visualization'] },
    { category: 'Tools and Platforms', skills: ['Git', 'GitHub', 'Maven', 'VS Code', 'IntelliJ IDEA', 'Jupyter Notebook', 'Microsoft Excel'] }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Technical Skills</h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3>{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="tech-stack fade-in-up" style={{ marginTop: '4rem' }}>
          <h3>Technology Stack</h3>
          <div className="tech-tags">
            <span className="tech-tag">Java</span>
            <span className="tech-tag">Spring Boot</span>
            <span className="tech-tag">Python</span>
            <span className="tech-tag">Django</span>
            <span className="tech-tag">React</span>
            <span className="tech-tag">JavaScript</span>
            <span className="tech-tag">HTML5</span>
            <span className="tech-tag">CSS3</span>
            <span className="tech-tag">MySQL</span>
            <span className="tech-tag">Git</span>
            <span className="tech-tag">REST APIs</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
