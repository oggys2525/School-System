import React, { useState, useEffect } from "react";
import { X, Gift, Sparkles, Calendar, BookOpen } from "lucide-react";
import "./DiscountPopup.css";

const DiscountPopup = ({ onActionClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the popup has already been shown in this session
    const isShown = sessionStorage.getItem("discount_popup_shown");
    if (!isShown) {
      // Small delay for better UX
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem("discount_popup_shown", "true");
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleAction = () => {
    setIsOpen(false);
    if (onActionClick) {
      onActionClick("programs");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="popup-close-btn" onClick={handleClose} aria-label="Close Popup">
          <X size={20} />
        </button>

        {/* Top Header Accent */}
        <div className="popup-header-accent">
          <Sparkles className="sparkle-icon" size={16} />
          <span>ការផ្តល់ជូនពិសេស / SPECIAL OFFER</span>
          <Sparkles className="sparkle-icon" size={16} />
        </div>

        {/* Main Content */}
        <div className="popup-body">
          <div className="discount-badge-circle">
            <span className="discount-pct">50%</span>
            <span className="discount-off">OFF</span>
          </div>

          <h3 className="popup-title-kh">បញ្ចុះតម្លៃពិសេស ៥០%</h3>
          <h4 className="popup-title-en">BIG PROMOTION - 50% SCHOLARSHIP</h4>
          
          <p className="popup-description-kh">
            ឱកាសពិសេសសម្រាប់វគ្គសិក្សាថ្មី! ទទួលបានការបញ្ចុះតម្លៃ ៥០% ភ្លាមៗ លើគ្រប់វគ្គសិក្សាព័ត៌មានវិទ្យា និងភាសាបរទេស។
          </p>
          <p className="popup-description-en">
            Special scholarship for the upcoming term! Enroll now and get 50% discount on all IT professional courses and language classes.
          </p>

          {/* Details Row */}
          <div className="popup-details">
            <div className="detail-item">
              <Gift size={16} className="detail-icon" />
              <span>Free Certificate & Study Materials</span>
            </div>
            <div className="detail-item">
              <Calendar size={16} className="detail-icon" />
              <span>Valid Until: <strong>July 15, 2026</strong></span>
            </div>
          </div>

          {/* Code Badge */}
          <div className="promo-code-container">
            <span className="promo-label">PROMO CODE:</span>
            <span className="promo-code">ITSCHOOL50</span>
          </div>

          {/* Action Buttons */}
          <div className="popup-actions">
            <button className="popup-btn-primary" onClick={handleAction}>
              <BookOpen size={16} />
              <span>ចុះឈ្មោះឥឡូវនេះ / Register Now</span>
            </button>
            <button className="popup-btn-secondary" onClick={handleClose}>
              បិទ / Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscountPopup;
