import React from 'react';
import { Award, MapPin, Phone, Mail } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>

        <div className="about-content">
          <div className="about-text fade-in-up">
            <p>
              I am a <strong>Full Stack Developer</strong> with professional experience in building web applications and RESTful APIs using Java Spring Boot, Python Django, React.js and MySQL.
            </p>

            <p>
              I also have experience in data analytics, including data cleaning, exploratory data analysis, statistical analysis and data visualization using Python, Pandas, NumPy, Matplotlib and Seaborn.
            </p>

            <p>
              I enjoy solving technical problems, developing practical applications and transforming data into meaningful insights. I continuously work on improving my technical knowledge and building solutions that deliver value.
            </p>
          </div>

          <div className="about-info slide-in-right">
            <div className="info-card">
              <Award size={32} className="info-icon" />
              <h3>Education</h3>
              <p>B.Sc. Information Technology</p>
              <small>Ultra Arts and Science College, 2025 | CGPA 6.4</small>
            </div>

            <div className="info-card">
              <MapPin size={32} className="info-icon" />
              <h3>Location</h3>
              <p>Madurai, Tamil Nadu</p>
              <small>India</small>
            </div>

            <div className="info-card">
              <Phone size={32} className="info-icon" />
              <h3>Phone</h3>
              <p>+91 7092967550</p>
              <small>Madurai, Tamil Nadu, India</small>
            </div>

            <div className="info-card">
              <Mail size={32} className="info-icon" />
              <h3>Email</h3>
              <p>infotechraj2005@gmail.com</p>
              <small>Open to professional opportunities</small>
            </div>

            <div className="info-card">
              <Award size={32} className="info-icon" />
              <h3>Experience</h3>
              <p>Software Developer</p>
              <small>Scopetech Software Solutions | May 2025 – November 2026</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
