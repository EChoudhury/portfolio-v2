import React, { useState, useEffect, useRef } from 'react';
import { pages } from './projectData';
import { FaGithub, FaLinkedin, FaUniversity, FaCity } from 'react-icons/fa';
import './App.css';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import PhotoGallery from './components/PhotoGallery';

const Portfolio: React.FC = () => {
  const [leftTextColor, setLeftTextColor] = useState('#000000');
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observer.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const color = entry.target.getAttribute('data-sidebar-color');
          if (color) setLeftTextColor(color);
        }
      });
    }, { threshold: 0.7 });

    const sections = document.querySelectorAll('.snap-section');
    sections.forEach((s) => observer.current?.observe(s));
    return () => observer.current?.disconnect();
  }, []);

  return (
    <div className="portfolio-container">
      <aside className="left-pane" style={{ color: leftTextColor }}>
        <div className="identity-card">
          <img src={`${import.meta.env.BASE_URL}/headshot_blurred.jpg`} alt="Erich" className="profile-img" style={{ borderColor: leftTextColor }} />
          <h1>Erich Choudhury</h1>
          <div className="social-links">
            <a href="https://github.com/EChoudhury" style={{ color: leftTextColor }}><FaGithub size={28} /></a>
            <a href="https://www.linkedin.com/in/erichchoudhury" style={{ color: leftTextColor }}><FaLinkedin size={28} /></a>
          </div>
          <p><a href="#about">About</a> | <a href="#projects">Projects</a> | <a href="#resume">Resume</a> | <a href="#gallery">Gallery</a></p>
        </div>
      </aside>

      <main className="right-pane">
        {pages.map((page) => (
          <React.Fragment key={page.id}>
            {/* 1. ABOUT SECTION */}
            <section className="snap-section" id="about" data-sidebar-color={page.sectionOneTextColor} style={{ backgroundColor: page.sectionOneTextColor }}>
              <div className="content-box">
                <h2 className="section-label">About</h2>
                <h1 className="main-title">{page.aboutTitle}</h1>
                <p className="description-text">{page.aboutText}</p>
                <h3 className="stack-title">Technical Stack:</h3>
                <p className="stack-text">{page.aboutStack}</p> 
              </div>
            </section>

            {/* 2. GRID SECTION */}
            <section className="snap-section" id="projects" data-sidebar-color={page.sectionTwoTextColor} style={{ backgroundColor: page.sectionTwoTextColor }}>
              <Projects 
                gridTitle={page.gridTitle} 
                subProjects={page.subProjects} 
              />
            </section>

            {/* 3. RESUME SECTION */}
            <section className="snap-section" id="resume" data-sidebar-color={page.sectionThreeTextColor} style={{ backgroundColor: page.sectionThreeTextColor }}>
              <div className="content-box" id="resume-section">
                {/* <h2 className="section-label">Resume</h2> */}
                {/* <h1 className="main-title">{page.resumeTitle}</h1> */}

                {/* Experience Timeline */}
                <div className="resume-timeline-group">
                  <h3 className="timeline-category-title"><FaCity /> Professional Experience</h3>
                  <Timeline items={page.resumeItems} />
                </div>

                {/* Academics Timeline */}
                <div className="resume-timeline-group">
                  <h3 className="timeline-category-title"><FaUniversity /> Academic Background</h3>
                  <Timeline items={page.resumeItemsEdu} />
                </div>
              </div>
            </section>

            {/* 4. Photo Gallery */}
            <section className="snap-section" id="gallery" data-sidebar-color={page.sectionFourTextColor} style={{ backgroundColor: page.sectionFourTextColor }}>
              <PhotoGallery />
            </section>
          </React.Fragment>
        ))}
      </main>
    </div>
  );
};

export default Portfolio;