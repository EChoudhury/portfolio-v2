import React, { useState } from 'react';
import type { SubProject } from '../types';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

interface ProjectGridProps {
  gridTitle: string;
  subProjects: SubProject[];
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ gridTitle, subProjects }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (i: number) => {
    setExpandedIndex(expandedIndex === i ? null : i);
  };

  return (
    <div className="grid-container">
      <h2 className="section-label">{gridTitle}</h2>
      <div className="project-grid">
        {subProjects.map((sub, i) => {
          const isExpanded = expandedIndex === i;
          const isHidden = expandedIndex !== null && !isExpanded;

          return (
            <div
              key={i}
              className={`grid-item ${isExpanded ? 'expanded' : ''} ${isHidden ? 'hidden' : ''}`}
              onClick={() => toggleExpand(i)}
            >
              <div className="grid-thumbnail-box">
                <img src={`${import.meta.env.BASE_URL}${sub.image}`} alt={sub.title} />
              </div>

              <div className="grid-text-content">
                <div className="grid-overlay">
                  <span id="title">{sub.title}</span>
                </div>

                {isExpanded && (
                  <div className="expanded-body">
                    <p>{sub.description}</p>
                  </div>
                )}

                <div className="tag-container">
                  {sub.tags.map((tag, j) => (
                    <span key={j} className="project-tag">#{tag} </span>
                  ))}
                  {sub.link !== '#' && (
                    <a 
                        href={sub.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="view-btn"
                        onClick={(e) => e.stopPropagation()} 
                    >
                        <FaGithub/>
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectGrid;