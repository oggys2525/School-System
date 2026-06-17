import React from "react";
import { Users, Award, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import "./Home.css";

const Home = ({ onTabChange }) => {
  return (
    <section className="home-hero-section">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="container hero-container">
          <div className="hero-text-content">
            <span className="hero-badge-pill">🚀 វគ្គសិក្សាថ្មី ឆ្នាំ ២០២៦ / New Term 2026</span>
            <h1 className="hero-title-kh">អភិវឌ្ឍន៍ជំនាញឌីជីថល ដើម្បីអនាគតរបស់អ្នក</h1>
            <h2 className="hero-title-en">Shape Your Digital Future with IT School</h2>
            <p className="hero-desc-kh">
              សិក្សាផ្ទាល់ជាមួយអ្នកជំនាញដែលមានបទពិសោធន៍ ការអនុវត្តជាក់ស្តែង ៨០% ទ្រឹស្តី ២០%។ ធានាថានឹងចេះច្បាស់ក្រោយបញ្ចប់វគ្គសិក្សា!
            </p>
            <p className="hero-desc-en">
              Learn directly from industry experts. Focus on 80% practical exercises and 20% theory. Job placement assistance upon graduation.
            </p>
            <div className="hero-buttons">
              <button className="hero-btn-primary" onClick={() => onTabChange("programs")}>
                វគ្គសិក្សាជំនាញ / IT Programs <ArrowRight size={16} />
              </button>
              <button className="hero-btn-secondary" onClick={() => onTabChange("results")}>
                លទ្ធផលសិក្សា / Student Result
              </button>
            </div>
          </div>
          
          <div className="hero-graphics-container">
            <div className="hero-card-promo">
              <div className="promo-badge">HOT OFFER</div>
              <h3>ចុះឈ្មោះថ្ងៃនេះ</h3>
              <div className="promo-price-box">
                <span className="promo-off-txt">ទទួលបាន</span>
                <span className="promo-discount-num">50% Off</span>
                <span className="promo-off-txt">អាហារូបករណ៍</span>
              </div>
              <p>គ្រប់វគ្គសិក្សាទាំងអស់ ទាំងភាសា និងកុំព្យូទ័រ</p>
              <button className="hero-promo-btn" onClick={() => onTabChange("programs")}>
                មើលវគ្គសិក្សា / View Courses
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Statistics Banner */}
      <div className="stats-banner-wrapper">
        <div className="container stats-container">
          <div className="stat-card">
            <Users className="stat-icon" size={28} />
            <div className="stat-info">
              <h4>5,000+</h4>
              <p>សិស្សបញ្ចប់ការសិក្សា / Graduates</p>
            </div>
          </div>
          <div className="stat-card">
            <Award className="stat-icon" size={28} />
            <div className="stat-info">
              <h4>15+</h4>
              <p>មុខវិជ្ជាជំនាញច្បាស់លាស់ / IT Specialties</p>
            </div>
          </div>
          <div className="stat-card">
            <Layers className="stat-icon" size={28} />
            <div className="stat-info">
              <h4>4 Campuses</h4>
              <p>សាខាទូទាំងប្រទេស / Branches</p>
            </div>
          </div>
          <div className="stat-card">
            <CheckCircle2 className="stat-icon" size={28} />
            <div className="stat-info">
              <h4>100% Practical</h4>
              <p>អនុវត្តផ្ទាល់នៅលើកុំព្យូទ័រ / Hands-on Lab</p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights Intro */}
      <div className="container section-padding">
        <div className="section-header">
          <h3 className="section-title-kh">ហេតុអ្វីជ្រើសរើស សាលា អាយធី?</h3>
          <p className="section-title-en">Why Choose IT School?</p>
        </div>
        <div className="grid-3">
          <div className="highlight-feature-card hover-lift">
            <div className="feat-number">01</div>
            <h4>គ្រូបង្រៀនជំនាញកម្រិតខ្ពស់ / Expert Instructors</h4>
            <p>
              គ្រូឧទ្ទេសទាំងអស់មានបទពិសោធន៍ការងារជាក់ស្តែងក្នុងឧស្សាហកម្មឌីជីថល និងគរុកោសល្យបណ្តុះបណ្តាលខ្ពស់។
            </p>
          </div>
          <div className="highlight-feature-card hover-lift">
            <div className="feat-number">02</div>
            <h4>បន្ទប់អនុវត្តស្តង់ដារ / Modern Tech Labs</h4>
            <p>
              បន្ទប់សិក្សាមានម៉ាស៊ីនត្រជាក់ គ្រឿងបំពាក់កុំព្យូទ័រជំនាន់ចុងក្រោយបង្អស់ និងបណ្តាញអ៊ីនធឺណិតល្បឿនលឿន។
            </p>
          </div>
          <div className="highlight-feature-card hover-lift">
            <div className="feat-number">03</div>
            <h4>ការធានាឱកាសការងារ / Internship & Placement</h4>
            <p>
              សាលាមានដៃគូសហការជាមួយក្រុមហ៊ុនធំៗជាច្រើន ដើម្បីជួយណែនាំការងារ និងឱកាសហាត់ការដល់សិស្សពូកែ។
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
