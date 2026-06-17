import React from "react";
import ResultPortal from "../../components/ResultPortal";

const StudentResults = () => {
  return (
    <section className="section-padding results-portal-section">
      <div className="container">
        <div className="section-header">
          <h3 className="section-title-kh">ពិនិត្យលទ្ធផលសិក្សា (Student Results)</h3>
          <p className="section-title-en">Digital Academic Scorecard</p>
        </div>
        
        <ResultPortal />
      </div>
    </section>
  );
};

export default StudentResults;
