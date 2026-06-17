import React, { useState } from "react";
import { Lock, User, LogOut, Award, Calendar, BookOpen, UserCheck, ShieldAlert, CheckCircle, Printer } from "lucide-react";
import { MOCK_STUDENTS } from "../data/mockData";
import "./ResultPortal.css";

const ResultPortal = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  const handleLoginClick = () => {
    setIsFormVisible(true);
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const matchedStudent = MOCK_STUDENTS[studentId.trim().toUpperCase()];

    if (matchedStudent && matchedStudent.password === password) {
      setStudent({
        id: studentId.trim().toUpperCase(),
        ...matchedStudent
      });
      setIsFormVisible(false);
    } else {
      setError("លេខសម្គាល់ ឬលេខសម្ងាត់មិនត្រឹមត្រូវ! / Invalid ID or Password!");
    }
  };

  const handleLogout = () => {
    setStudent(null);
    setStudentId("");
    setPassword("");
    setIsFormVisible(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="portal-wrapper">
      {/* 1. NOT LOGGED IN STATE */}
      {!student && !isFormVisible && (
        <div className="portal-landing-card">
          <div className="portal-icon-container">
            <Lock className="portal-lock-icon" size={48} />
          </div>
          <h2 className="portal-title-kh">ប្រព័ន្ធពិនិត្យលទ្ធផលសិក្សារបស់និស្សិត</h2>
          <h3 className="portal-title-en">Student Result Management System</h3>
          <p className="portal-desc">
            សូមចុចលើប៊ូតុងខាងក្រោមដើម្បីចូលទៅកាន់គណនីរបស់អ្នក និងត្រួតពិនិត្យលទ្ធផលសិក្សា ព្រមទាំងពិន្ទុតាមមុខវិជ្ជា។
          </p>
          <p className="portal-desc-en">
            Please click the login button below to securely access your student profile and view your semester examination results.
          </p>
          <button className="portal-login-trigger-btn" onClick={handleLoginClick}>
            🔑 ចូលទៅកាន់ប្រព័ន្ធ / Click to Login
          </button>
        </div>
      )}

      {/* 2. LOGIN FORM CARD */}
      {!student && isFormVisible && (
        <div className="login-card">
          <div className="login-header">
            <div className="login-badge">
              <UserCheck size={24} />
            </div>
            <h3>និស្សិតចូលប្រព័ន្ធ / Student Login</h3>
            <p>សូមបញ្ចូលលេខសម្គាល់និស្សិត និងលេខសម្ងាត់</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="studentId">លេខសម្គាល់និស្សិត / Student ID</label>
              <div className="input-wrapper">
                <User size={16} className="input-icon" />
                <input
                  type="text"
                  id="studentId"
                  placeholder="ឧ. STD001"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">លេខសម្ងាត់ / Password</label>
              <div className="input-wrapper">
                <Lock size={16} className="input-icon" />
                <input
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="login-error-msg">
                <ShieldAlert size={16} />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="login-btn-submit">
              ចូលគណនី / Sign In
            </button>
            
            <button type="button" className="login-btn-cancel" onClick={() => setIsFormVisible(false)}>
              ត្រឡប់ក្រោយ / Cancel
            </button>
          </form>

          {/* Tester Help Panel */}
          <div className="tester-accounts-panel">
            <h4>គណនីសាកល្បង / Test Credentials:</h4>
            <ul>
              <li><strong>Student ID:</strong> <code>STD001</code>  | <strong>Password:</strong> <code>password123</code> (Sok Dara)</li>
              <li><strong>Student ID:</strong> <code>STD002</code>  | <strong>Password:</strong> <code>password123</code> (Chan Nary)</li>
              <li><strong>Student ID:</strong> <code>STD003</code>  | <strong>Password:</strong> <code>password123</code> (Keo Piseth)</li>
              <li><strong>Student ID:</strong> <code>STD004</code>  | <strong>Password:</strong> <code>password123</code> (Vannak Rotha)</li>
            </ul>
          </div>
        </div>
      )}

      {/* 3. LOGGED IN SCORECARD DISPLAY */}
      {student && (
        <div className="scorecard-container printable-scorecard">
          {/* Header Controls (Hidden during printing) */}
          <div className="scorecard-controls no-print">
            <button className="ctrl-btn print-btn" onClick={handlePrint}>
              <Printer size={16} /> Print Scorecard
            </button>
            <button className="ctrl-btn logout-btn" onClick={handleLogout}>
              <LogOut size={16} /> Log Out
            </button>
          </div>

          {/* Academic Report Card Header */}
          <div className="report-header">
            <div className="report-school-details">
              <h2>សាលា អាយធី (IT School)</h2>
              <h3>ព្រឹត្តិបត្រពិន្ទុផ្លូវការ / OFFICIAL TRANSCRIPT</h3>
            </div>
            <div className="report-status-stamp">
              <CheckCircle size={20} className="status-stamp-icon" />
              <span>OFFICIAL</span>
            </div>
          </div>

          {/* Student Profile Block */}
          <div className="student-profile-block">
            <div className="student-avatar-wrapper">
              <img src={student.avatar} alt={student.nameEn} className="student-avatar" />
            </div>
            <div className="student-meta-details">
              <div className="meta-grid">
                <div className="meta-cell">
                  <span className="meta-label">ឈ្មោះខ្មែរ / Khmer Name</span>
                  <span className="meta-val font-khmer">{student.nameKh}</span>
                </div>
                <div className="meta-cell">
                  <span className="meta-label">English Name</span>
                  <span className="meta-val font-bold">{student.nameEn}</span>
                </div>
                <div className="meta-cell">
                  <span className="meta-label">អត្តលេខ / Student ID</span>
                  <span className="meta-val highlight-id">{student.id}</span>
                </div>
                <div className="meta-cell">
                  <span className="meta-label">ភេទ / Gender</span>
                  <span className="meta-val">{student.gender}</span>
                </div>
                <div className="meta-cell">
                  <span className="meta-label">ថ្ងៃខែឆ្នាំកំណើត / DOB</span>
                  <span className="meta-val">{student.dob}</span>
                </div>
                <div className="meta-cell">
                  <span className="meta-label">ជំនាញសិក្សា / Major Program</span>
                  <span className="meta-val font-bold">{student.program}</span>
                </div>
                <div className="meta-cell">
                  <span className="meta-label">សាខាសិក្សា / Campus Branch</span>
                  <span className="meta-val">{student.branch}</span>
                </div>
                <div className="meta-cell">
                  <span className="meta-label">ជំនាន់សិក្សា / Batch</span>
                  <span className="meta-val">{student.batch}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Semester Overview Cards */}
          <div className="kpi-grid">
            <div className="kpi-card">
              <Award className="kpi-icon gpa-icon" size={24} />
              <div className="kpi-info">
                <span className="kpi-label">Cumulative GPA</span>
                <span className="kpi-val">{student.gpa.toFixed(2)}</span>
              </div>
            </div>
            <div className="kpi-card">
              <Calendar className="kpi-icon att-icon" size={24} />
              <div className="kpi-info">
                <span className="kpi-label">Attendance Rate</span>
                <span className="kpi-val">{student.attendance}</span>
              </div>
            </div>
            <div className="kpi-card">
              <BookOpen className="kpi-icon status-icon" size={24} />
              <div className="kpi-info">
                <span className="kpi-label">Result Status</span>
                <span className="kpi-val status-pass">{student.status}</span>
              </div>
            </div>
          </div>

          {/* Grades Table */}
          <div className="grades-table-wrapper">
            <table className="grades-table">
              <thead>
                <tr>
                  <th style={{ width: "50px" }}>#</th>
                  <th>មុខវិជ្ជា / Academic Subject</th>
                  <th style={{ width: "80px", textAlign: "center" }}>ក្រេឌីត / Credits</th>
                  <th style={{ width: "80px", textAlign: "center" }}>ពិន្ទុ / Score</th>
                  <th style={{ width: "80px", textAlign: "center" }}>និទ្ទេស / Grade</th>
                </tr>
              </thead>
              <tbody>
                {student.grades.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td className="subject-name">{item.subject}</td>
                    <td style={{ textAlign: "center" }}>{item.credit}</td>
                    <td style={{ textAlign: "center" }} className="subject-score">{item.score}</td>
                    <td style={{ textAlign: "center" }}>
                      <span className={`grade-badge grade-${item.grade.replace("+", "plus")}`}>
                        {item.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Disclaimer Footer */}
          <div className="report-footer">
            <p>
              * ព្រឹត្តិបត្រនេះត្រូវបានបង្កើតឡើងដោយប្រព័ន្ធព័ត៌មានវិទ្យា IT School។ ក្នុងករណីកែប្រែដោយគ្មានការអនុញ្ញាត នឹងត្រូវចាត់ទុកជាមោឃៈ។
            </p>
            <p className="en-footer">
              * This official digital transcript is compiled by IT School Academic Management. Unauthorized alteration renders it void.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultPortal;
