import React from 'react';
import './Timeline.css';
import type { ResumeItem } from '../types';

interface TimelineProps {
  items: ResumeItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="timeline-container">
      {items.map((item, index) => (
        <div key={index} className="timeline-item">
          {/* Left Side: Date */}
          <div className="timeline-date">
            {item.year}
          </div>

          {/* Center: The Line and Dot */}
          <div className="timeline-marker">
            <div className="timeline-dot"></div>
            {index !== items.length - 1 && <div className="timeline-line"></div>}
          </div>

          {/* Right Side: Content */}
          <div className="timeline-content">
            <h4 className="timeline-title">{item.role}</h4>
            <p className="timeline-company">{item.company}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;