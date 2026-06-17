import React, { useState, useEffect } from "react";
import { Phone, Mail, Send, Globe, Menu, X, GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import "./Header.css";

// Import banner slides
import banner1 from "../assets/banner_slide/banner1.jpg";
import banner2 from "../assets/banner_slide/banner2.jpg";
import banner3 from "../assets/banner_slide/banner3.png";
import banner4 from "../assets/banner_slide/banner4.png";

const Header = ({ activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState("kh"); // kh or en
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    { img: banner1, alt: "IT School Banner 1" },
    { img: banner2, alt: "IT School Banner 2" },
    { img: banner3, alt: "IT School Banner 3" },
    { img: banner4, alt: "IT School Banner 4" }
  ];

  useEffect(() => {
    if (activeTab !== "home") return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeTab]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const navigationItems = [
    { id: "home", labelKh: "ទំព័រដើម", labelEn: "Home" },
    { id: "programs", labelKh: "វគ្គសិក្សាជំនាញ", labelEn: "IT Programs" },
    { id: "languages", labelKh: "វគ្គសិក្សាភាសា", labelEn: "Languages" },
    { id: "branches", labelKh: "សាខាយើងខ្ញុំ", labelEn: "Our Branches" },
    { id: "results", labelKh: "លទ្ធផលសិក្សា", labelEn: "Student Results" },
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    
    // Smooth scroll to the corresponding section if it exists
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="school-header">
      {/* 1. TOP BAR */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="contact-info">
            <span className="contact-item">
              <Phone size={14} />
              <a href="tel:012345678">012 345 678</a> / <a href="tel:098765432">098 765 432</a>
            </span>
            <span className="contact-item hide-mobile">
              <Mail size={14} />
              <a href="mailto:info@itschool.edu.kh">info@itschool.edu.kh</a>
            </span>
          </div>
          <div className="top-utilities">
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://t.me" target="_blank" rel="noreferrer" title="Telegram">
                <Send size={14} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" title="YouTube">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
            <div className="language-selector">
              <button 
                className={`lang-btn ${lang === "kh" ? "active" : ""}`} 
                onClick={() => setLang("kh")}
                title="Khmer"
              >
                🇰🇭 <span>ខ្មែរ</span>
              </button>
              <button 
                className={`lang-btn ${lang === "en" ? "active" : ""}`} 
                onClick={() => setLang("en")}
                title="English"
              >
                🇺🇸 <span>EN</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE LOGO BAR */}
      <div className="logo-bar">
        <div className="container logo-bar-content">
          <div className="logo-branding" onClick={() => handleNavClick("home")}>
            <div className="logo-icon-wrapper">
              <GraduationCap className="logo-icon" size={40} />
            </div>
            <div className="logo-text">
              <h1 className="logo-title-kh">សាលា អាយធី</h1>
              <h2 className="logo-title-en">IT SCHOOL</h2>
              <span className="logo-sub">Developing Skills for the Digital Future</span>
            </div>
          </div>
          <div className="header-badge hide-tablet">
            <div className="badge-item">
              <span className="badge-number">4</span>
              <span className="badge-label">
                សាខាទូទាំងប្រទេស<br />
                Campuses
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. STICKY NAVIGATION BAR */}
      <nav className="nav-bar">
        <div className="container nav-container">
          <ul className="nav-links hide-mobile">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`nav-btn ${activeTab === item.id ? "active" : ""}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {lang === "kh" ? item.labelKh : item.labelEn}
                </button>
              </li>
            ))}
          </ul>

          <div className="portal-button-wrapper hide-mobile">
            <button 
              className={`portal-nav-btn ${activeTab === "results" ? "portal-active" : ""}`}
              onClick={() => handleNavClick("results")}
            >
              🎓 Portal Result
            </button>
          </div>

          <button 
            className="mobile-menu-toggle show-mobile" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* AUTO-SLIDING BANNER (Only on Home Page) */}
      {activeTab === "home" && (
        <div className="slider-wrapper">
          <div className="slider-container">
            {banners.map((banner, index) => (
              <div
                key={index}
                className={`slide ${index === currentSlide ? "slide-active" : ""}`}
              >
                <img src={banner.img} alt={banner.alt} className="slide-image" />
              </div>
            ))}
            
            {/* Slider Controls */}
            <button className="slider-btn prev-btn" onClick={prevSlide} aria-label="Previous Slide">
              <ChevronLeft size={24} />
            </button>
            <button className="slider-btn next-btn" onClick={nextSlide} aria-label="Next Slide">
              <ChevronRight size={24} />
            </button>

            {/* Slider Dots */}
            <div className="slider-dots">
              {banners.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? "dot-active" : ""}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. MOBILE NAVIGATION DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="mobile-nav">
          <ul>
            {navigationItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`mobile-nav-btn ${activeTab === item.id ? "active" : ""}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {lang === "kh" ? item.labelKh : item.labelEn}
                </button>
              </li>
            ))}
            <li>
              <button
                className="mobile-nav-btn portal-highlight"
                onClick={() => handleNavClick("results")}
              >
                🎓 Student Result Portal
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
