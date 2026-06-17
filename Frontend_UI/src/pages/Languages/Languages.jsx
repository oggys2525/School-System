import React from "react";
import { LANGUAGE_PROGRAMS } from "../../data/mockData";
import { Globe, Languages as LangIcon } from "lucide-react";
import "./Languages.css";

const iconMap = {
  Globe,
  Languages: LangIcon
};

const Languages = ({ onEnroll }) => {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-header">
          <h3 className="section-title-kh">វគ្គសិក្សាភាសាបរទេស (Language Courses)</h3>
          <p className="section-title-en">Foreign Languages Programs</p>
        </div>

        <div className="grid-2">
          {LANGUAGE_PROGRAMS.map((langProg) => {
            const IconComponent = iconMap[langProg.icon] || Globe;
            return (
              <div key={langProg.id} className="lang-program-card hover-lift">
                <div className="lang-header">
                  <div className="lang-icon-wrapper">
                    <IconComponent size={24} />
                  </div>
                  <div className="lang-title-block">
                    <h4>{langProg.titleKh}</h4>
                    <h5>{langProg.titleEn}</h5>
                  </div>
                </div>
                
                <div className="lang-body">
                  <p className="lang-desc-kh">{langProg.descriptionKh}</p>
                  <p className="lang-desc-en">{langProg.descriptionEn}</p>
                  
                  <div className="lang-levels">
                    <strong>កម្រិតសិក្សា / Levels:</strong>
                    <ul>
                      {langProg.levels.map((level, i) => (
                        <li key={i}>{level}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lang-footer">
                  <div className="lang-meta">
                    <span>⏱️ {langProg.duration}</span>
                    <span className="price-highlight">💰 {langProg.fee}</span>
                  </div>
                  <button className="enroll-btn" onClick={() => onEnroll(langProg.titleKh)}>
                    ចុះឈ្មោះសិក្សា / Enroll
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

export default Languages;
