import React from 'react';
import { Briefcase, GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import './Career.css';

const Career = () => {
  const responsibilities = [
    'Designed, developed and maintained full-stack web applications using Java Spring Boot and React.js.',
    'Built and consumed RESTful APIs for frontend-backend integration.',
    'Implemented JWT and Bearer Token authentication and authorization.',
    'Integrated third-party APIs using OAuth 2.0 and API keys.',
    'Developed and optimized MySQL schemas, queries and stored procedures.',
    'Built responsive interfaces using HTML5, CSS3 and JavaScript.',
    'Performed data analysis using Python, Pandas and NumPy.',
    'Created visualizations and reports using Matplotlib and Seaborn.',
    'Collaborated with Agile teams through sprint planning and code reviews.',
    'Used Git and GitHub for version control and collaboration.',
    'Wrote unit and integration tests.'
  ];

  return (
    <section id="experience" className="career">
      <div className="container">
        <h2>Experience & Qualifications</h2>
        <div className="career-grid">
          <article className="experience-card">
            <div className="career-heading">
              <span className="career-icon"><Briefcase size={24} /></span>
              <div>
                <h3>Software Developer</h3>
                <p>Scopetech Software Solutions</p>
              </div>
            </div>
            <div className="career-meta">
              <span><MapPin size={16} /> Madurai, Tamil Nadu</span>
              <span><Calendar size={16} /> May 2025 – November 2026</span>
            </div>
            <ul className="responsibility-list">
              {responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>

          <div className="career-side">
            <article id="education" className="qualification-card">
              <div className="career-heading">
                <span className="career-icon"><GraduationCap size={24} /></span>
                <div>
                  <h3>B.Sc. Information Technology</h3>
                  <p>Ultra Arts and Science College</p>
                </div>
              </div>
              <div className="qualification-meta">
                <span>Madurai, Tamil Nadu</span>
                <strong>2025</strong>
                <strong>CGPA 6.4</strong>
              </div>
            </article>

            <article id="achievements" className="qualification-card achievements-card">
              <div className="career-heading">
                <span className="career-icon"><Award size={24} /></span>
                <div>
                  <h3>TCS iON NQT 2026</h3>
                  <p>National Qualifier Test</p>
                </div>
              </div>
              <div className="score-grid">
                <div><strong>75.09%</strong><span>Overall IT</span></div>
                <div><strong>87.05%</strong><span>Quantitative & Reasoning</span></div>
                <div><strong>72.47%</strong><span>Python Programming</span></div>
              </div>
              <div className="certification">
                <h4>Junior Data Analyst Certification</h4>
                <p>Vinsys IT Services</p>
                <small>Tamil Nadu Skill Development Corporation (TNSDC) · 2026</small>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;
