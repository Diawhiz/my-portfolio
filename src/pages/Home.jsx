// src/pages/Home.jsx

import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// --- DATA: Centralized Content ---
const profileContent = {
  name: 'Ariyo Israel Gbemisola',
  title: 'Self-Taught Software Developer',
  tagline: 'Building Scalable Web Solutions & Python Automation',
  about: "Self-taught software developer with over 2 years of experience delivering 10+ client projects in responsive web applications and Python automation. Proficient in HTML5, CSS, JavaScript, Django, and MySQL, I build scalable, user-focused solutions that drive business growth. I have a proven ability to solve complex technical challenges and deliver high-quality projects on time and within budget.",
  skills: {
    frontend: ['JavaScript', 'HTML5', 'CSS', 'Bootstrap', 'React (Basics)'],
    backend: ['Python', 'Django', 'Django REST Framework', 'MySQL', 'REST APIs'],
    tools: ['Git/GitHub', 'Heroku', 'AWS', 'CI/CD', 'Linux', 'Unit Testing'],
  },
  imagePath: '/images/diawhiz.jpeg', 
  cvPath: 'ariyo_gbemisola.pdf', 
};

const Home = () => {
  // Refs for Scroll Reveal
  const sectionRefs = useRef([]);
  const setRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  useEffect(() => {
    // Scroll Reveal Logic using Intersection Observer
    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible'); 
          observer.unobserve(entry.target); 
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '0px',
      threshold: 0.1, 
    });

    sectionRefs.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => {
      sectionRefs.current.forEach(el => {
        if (el) observer.unobserve(el);
      });
    };
  }, []); 

  return (
    <>
      <Navbar />
      <main>
        {/* 1. HERO SECTION (Main Heading Only) */}
        <section className="hero">
            <div className="container">
                <p className="hero-greeting">Hi, I'm {profileContent.name.split(' ')[0]}</p>
                <h1 className="hero-title">
                    {profileContent.title}
                    <span className="accent-text"> & Python Specialist.</span>
                </h1>
                <p className="hero-subtitle">{profileContent.tagline}</p>
            </div>
        </section>


        {/* 2. ABOUT SECTION (COMBINED IMAGE, TEXT & BUTTONS) */}
        <section className="about" id="about" ref={setRef}>
            <div className="container">
                <h2 className="section-title">About Me</h2>
                
                {/* --- Layout Fix: Image and Text Side-by-Side using about-content-grid --- */}
                <div className="about-content-grid">
                    {/* Image Column */}
                    <div className="about-image-wrapper">
                        <img 
                            src={profileContent.imagePath} 
                            alt="Ariyo Israel Gbemisola" 
                            className="profile-image" 
                        />
                    </div>
                    {/* Text and Buttons Column */}
                    <div className="about-text-content">
                        <p className="about-intro-text">{profileContent.about}</p>
                        
                        {/* Buttons (CTA Group) */}
                        <div className="cta-group" style={{marginTop: '2rem'}}>
                            <Link to="/projects" className="cta-button primary">View Projects</Link>
                            <a href={`/${profileContent.cvPath}`} className="cta-button secondary" download>Download CV</a>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {/* 3. SKILLS SECTION */}
        <section className="skills-section" ref={setRef}>
            <div className="container">
                <h2 className="section-title">Technical Expertise</h2>
                <div className="skills-grid">
                    <div className="skill-card">
                        <h4>Frontend</h4>
                        <ul className="tag-list">
                            {profileContent.skills.frontend.map((skill, index) => <li key={index}>{skill}</li>)}
                        </ul>
                    </div>
                    <div className="skill-card">
                        <h4>Backend & Databases</h4>
                        <ul className="tag-list">
                            {profileContent.skills.backend.map((skill, index) => <li key={index}>{skill}</li>)}
                        </ul>
                    </div>
                    <div className="skill-card">
                        <h4>Tools & DevOps</h4>
                        <ul className="tag-list">
                            {profileContent.skills.tools.map((skill, index) => <li key={index}>{skill}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Home;