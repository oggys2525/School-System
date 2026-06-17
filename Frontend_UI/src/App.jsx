import React, { useState } from "react";
import Header from "./components/Header";
import DiscountPopup from "./components/DiscountPopup";
import Home from "./pages/Home/Home";
import ITPrograms from "./pages/ITPrograms/ITPrograms";
import Languages from "./pages/Languages/Languages";
import Branches from "./pages/Branches/Branches";
import StudentResults from "./pages/StudentResults/StudentResults";
import { SCHOOL_INFO } from "./data/mockData";
import { CheckCircle2 } from "lucide-react";
import "./App.css";

const App = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [enrollModal, setEnrollModal] = useState({ isOpen: false, courseTitle: "" });
  const [enrollForm, setEnrollForm] = useState({ name: "", phone: "", branch: "pp", time: "morning" });
  const [enrollSuccess, setEnrollSuccess] = useState(false);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleEnrollClick = (title) => {
    setEnrollModal({ isOpen: true, courseTitle: title });
    setEnrollSuccess(false);
  };

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    // Simulate API enrollment registration
    setEnrollSuccess(true);
    setTimeout(() => {
      setEnrollModal({ isOpen: false, courseTitle: "" });
      setEnrollForm({ name: "", phone: "", branch: "pp", time: "morning" });
      setEnrollSuccess(false);
    }, 2500);
  };

  return (
    <div className="app-container">
      {/* 1. DISCOUNT POPUP MODAL (ON MOUNT) */}
      <DiscountPopup onActionClick={handleTabChange} />

      {/* 2. SCHOOL HEADER */}
      <Header activeTab={activeTab} setActiveTab={handleTabChange} />

      {/* 3. MAIN WORKSPACE CONTENT */}
      <main className="main-content">
        
        {/* ============ HOME SECTION ============ */}
        <div className={activeTab === "home" ? "active-sec" : "hide-sec"}>
          <Home onTabChange={handleTabChange} />
        </div>

        {/* ============ IT PROGRAMS SECTION ============ */}
        <div className={activeTab === "programs" ? "active-sec" : "hide-sec"}>
          <ITPrograms onEnroll={handleEnrollClick} />
        </div>

        {/* ============ LANGUAGES SECTION ============ */}
        <div className={activeTab === "languages" ? "active-sec" : "hide-sec"}>
          <Languages onEnroll={handleEnrollClick} />
        </div>

        {/* ============ BRANCHES SECTION ============ */}
        <div className={activeTab === "branches" ? "active-sec" : "hide-sec"}>
          <Branches />
        </div>

        {/* ============ RESULTS PORTAL SECTION ============ */}
        <div className={activeTab === "results" ? "active-sec" : "hide-sec"}>
          <StudentResults />
        </div>

      </main>

      {/* ============ FOOTER SECTION ============ */}
      <footer className="school-footer">
        <div className="container footer-grid">
          <div className="footer-col-branding">
            <div className="footer-logo">
              <div className="footer-logo-box">IT</div>
              <div>
                <h4 className="footer-school-kh">សាលា អាយធី</h4>
                <h5 className="footer-school-en">IT SCHOOL</h5>
              </div>
            </div>
            <p className="footer-tagline">
              បណ្តុះបណ្តាលជំនាញបច្ចេកវិទ្យា និងភាសាបរទេសកម្រិតស្តង់ដារ ដើម្បីធានាភាពជោគជ័យក្នុងអាជីពការងារ។
            </p>
            <div className="footer-socials">
              <a href={SCHOOL_INFO.socials.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a href={SCHOOL_INFO.socials.telegram} target="_blank" rel="noreferrer">Telegram</a>
              <a href={SCHOOL_INFO.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>
            </div>
          </div>

          <div className="footer-col-links">
            <h4>តំណភ្ជាប់រហ័ស / Quick Links</h4>
            <ul>
              <li><button onClick={() => handleTabChange("home")}>ទំព័រដើម / Home</button></li>
              <li><button onClick={() => handleTabChange("programs")}>វគ្គសិក្សាជំនាញ / IT Programs</button></li>
              <li><button onClick={() => handleTabChange("languages")}>វគ្គសិក្សាភាសា / Languages</button></li>
              <li><button onClick={() => handleTabChange("branches")}>សាខាយើងខ្ញុំ / Campuses</button></li>
              <li><button onClick={() => handleTabChange("results")}>លទ្ធផលសិក្សា / Results Portal</button></li>
            </ul>
          </div>

          <div className="footer-col-contact">
            <h4>ទំនាក់ទំនង / Head Office Info</h4>
            <p><strong>Hotline:</strong> {SCHOOL_INFO.hotline}</p>
            <p><strong>Email:</strong> {SCHOOL_INFO.email}</p>
            <p><strong>Address:</strong> #123 Russian Blvd, Phnom Penh, Cambodia</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-content">
            <p>© 2026 IT School Cambodia. All Rights Reserved.</p>
            <p>Designed with ❤️ for Future Developers.</p>
          </div>
        </div>
      </footer>

      {/* ============ ENROLL MODAL ============ */}
      {enrollModal.isOpen && (
        <div className="modal-overlay" onClick={() => setEnrollModal({ isOpen: false, courseTitle: "" })}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>ចុះឈ្មោះចូលរៀន / Course Registration</h3>
              <p>វគ្គសិក្សា៖ <strong>{enrollModal.courseTitle}</strong></p>
            </div>
            
            {enrollSuccess ? (
              <div className="enroll-success-pane">
                <CheckCircle2 size={48} className="success-icon" />
                <h4>ការចុះឈ្មោះជោគជ័យ!</h4>
                <p>យើងខ្ញុំនឹងទាក់ទងទៅកាន់អ្នកក្នុងពេលឆាប់ៗនេះ។</p>
                <p className="en-msg">Registration Successful! Our team will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="enroll-form">
                <div className="modal-form-group">
                  <label>ឈ្មោះពេញ / Full Name *</label>
                  <input 
                    type="text" 
                    placeholder="ឈ្មោះរបស់អ្នក" 
                    value={enrollForm.name}
                    onChange={(e) => setEnrollForm({...enrollForm, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="modal-form-group">
                  <label>លេខទូរស័ព្ទ / Phone Number *</label>
                  <input 
                    type="tel" 
                    placeholder="លេខទូរស័ព្ទរបស់សិស្ស" 
                    value={enrollForm.phone}
                    onChange={(e) => setEnrollForm({...enrollForm, phone: e.target.value})}
                    required 
                  />
                </div>
                <div className="modal-form-group">
                  <label>ជ្រើសរើសសាខា / Preferred Campus *</label>
                  <select 
                    value={enrollForm.branch}
                    onChange={(e) => setEnrollForm({...enrollForm, branch: e.target.value})}
                  >
                    <option value="pp">Phnom Penh Campus</option>
                    <option value="sr">Siem Reap Campus</option>
                    <option value="bb">Battambang Campus</option>
                    <option value="kc">Kampong Cham Campus</option>
                  </select>
                </div>
                <div className="modal-form-group">
                  <label>ម៉ោងសិក្សា / Preferred Class Time *</label>
                  <select 
                    value={enrollForm.time}
                    onChange={(e) => setEnrollForm({...enrollForm, time: e.target.value})}
                  >
                    <option value="morning">Morning (8:00 AM - 11:00 AM)</option>
                    <option value="afternoon">Afternoon (2:00 PM - 5:00 PM)</option>
                    <option value="evening">Evening (5:30 PM - 8:30 PM)</option>
                    <option value="weekend">Weekend Saturday - Sunday</option>
                  </select>
                </div>
                
                <div className="modal-actions">
                  <button type="submit" className="modal-submit-btn">បញ្ជូនការចុះឈ្មោះ / Submit</button>
                  <button 
                    type="button" 
                    className="modal-cancel-btn" 
                    onClick={() => setEnrollModal({ isOpen: false, courseTitle: "" })}
                  >
                    បោះបង់ / Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
