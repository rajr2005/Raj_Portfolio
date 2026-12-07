import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status.type) setStatus({ type: '', message: '' });
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      return 'Please complete all fields.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email address.';
    }

    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      return;
    }

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'Email service is not configured. Please try again later.'
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim()
        },
        { publicKey }
      );

      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus({
        type: 'success',
        message: 'Thanks for your message! It has been sent successfully.'
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Unable to send your message. Please try again or email me directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>

        <div className="contact-content">
          <div className="contact-info fade-in-up">
            <p className="contact-intro">
              I'm always open to new opportunities and interesting projects. Feel free to reach out!
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <Mail size={24} className="contact-icon" />
                <div>
                  <h4>Email</h4>
                  <a href="mailto:infotechraj2005@gmail.com">infotechraj2005@gmail.com</a>
                </div>
              </div>

              <div className="contact-method">
                <Phone size={24} className="contact-icon" />
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+917092967550">+91 7092967550</a>
                </div>
              </div>

              <div className="contact-method">
                <MapPin size={24} className="contact-icon" />
                <div>
                  <h4>Location</h4>
                  <p>Madurai, Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            <div className="contact-social">
              <h4>Connect With Me</h4>
              <div className="social-links-large">
                <a href="https://github.com/rajr2005" target="_blank" rel="noopener noreferrer" className="social-link-large">
                  GitHub
                </a>
                <a href="https://linkedin.com/in/r-raj-620638298" target="_blank" rel="noopener noreferrer" className="social-link-large">
                  LinkedIn
                </a>
                
              </div>
            </div>
          </div>

          <form className="contact-form slide-in-right" onSubmit={handleSubmit}>
            {status.message && (
              <div className={status.type === 'success' ? 'success-message' : 'error-message'} role="alert">
                {status.type === 'success' ? '✓ ' : '! '}
                {status.message}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your message here..."
                rows="5"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
