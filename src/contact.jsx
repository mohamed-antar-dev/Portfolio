import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import "./SocialButtons.css";

export default function Contact() {
  
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">03.</span> Contact Me
        </h2>
        <div className="contact-wrapper">
          <div className="contact-intro">
            <h3>Let's Work Together</h3>
            <p>
              info: antarmohamed205@gmail.com<br></br>
              number: +212697059779
            </p>
            <div className="social-container">
      <a href="https://mail.google.com/mail/?view=cm&fs=1&to=antarmohamed205@email.com"
       target="_blank"
       className="social-btn gmail">
        <FontAwesomeIcon icon={faEnvelope} />
        Gmail
      </a>

      <a
        href="https://wa.me/+212697059779?text=Hello%20Mohamed%20i want%20 to%20speak%20with%20you"
         target="_blank"
        rel="noopener noreferrer"
        className="social-btn whatsapp"
      >
        <FontAwesomeIcon icon={faWhatsapp} />
        WhatsApp
      </a>

      <a
        href="https://www.linkedin.com/in/antar-mohamed-111b64396/"
        target="_blank"
        rel="noopener noreferrer"
        className="social-btn linkedin"
      >
        <FontAwesomeIcon icon={faLinkedinIn} />
        LinkedIn
      </a>
    </div>
          </div>
        </div>
      </div>
    </section>
  );
}