import React from "react";
import { IT_PROGRAMS } from "../../data/mockData";
import { Palette, Video, Compass, Laptop, TrendingUp, BookOpen } from "lucide-react";
import "./ITPrograms.css";

// Dynamic Icon Mapping
const iconMap = {
  Palette,
  Video,
  Compass,
  Laptop,
  TrendingUp
};

const ITPrograms = ({ onEnroll }) => {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-header">
          <h3 className="section-title-kh">វគ្គសិក្សាផ្នែកបច្ចេកវិទ្យា (IT Programs)</h3>
          <p className="section-title-en">Professional IT Short Courses</p>
        </div>
        
        <div className="grid-2">
          {IT_PROGRAMS.map((program) => {
            const IconComponent = iconMap[program.icon] || BookOpen;
            return (
              <div key={program.id} className="program-card hover-lift">
                <div className="program-card-header">
                  <div className="program-icon-wrapper">
                    <IconComponent size={24} />
                  </div>
                  <div className="program-title-block">
                    <h4 className="prog-kh">{program.titleKh}</h4>
                    <h5 className="prog-en">{program.titleEn}</h5>
                  </div>
                </div>
                
                <div className="program-card-body">
                  <p className="prog-desc-kh">{program.descriptionKh}</p>
                  <p className="prog-desc-en">{program.descriptionEn}</p>
                  
                  <div className="program-tools">
                    <strong>ឧបករណ៍បណ្តុះបណ្តាល / Software Tools:</strong>
                    <div className="tools-tags">
                      {program.tools.map((tool, idx) => (
                        <span key={idx} className="tool-tag">{tool}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="program-card-footer">
                  <div className="footer-meta">
                    <span className="meta-info">⏱️ {program.duration}</span>
                    <span className="meta-info price-highlight">💰 {program.fee}</span>
                  </div>
                  <button className="enroll-btn" onClick={() => onEnroll(program.titleKh)}>
                    ចុះឈ្មោះសិក្សា / Enroll Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ITPrograms;
