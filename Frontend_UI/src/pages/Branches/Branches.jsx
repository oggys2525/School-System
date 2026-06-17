import React from "react";
import { BRANCHES } from "../../data/mockData";
import { MapPin } from "lucide-react";
import "./Branches.css";

const Branches = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-header">
          <h3 className="section-title-kh">សាខាបណ្តុះបណ្តាលទាំង ៤ (Our 4 Branches)</h3>
          <p className="section-title-en">IT School Campuses Location</p>
        </div>

        <div className="grid-4">
          {BRANCHES.map((branch) => (
            <div key={branch.id} className="branch-card hover-lift">
              <div className="branch-card-header">
                <MapPin className="branch-pin" size={24} />
                <h4>{branch.nameKh}</h4>
                <h5>{branch.nameEn}</h5>
              </div>
              
              <div className="branch-card-body">
                <p className="branch-addr-kh">📍 {branch.addressKh}</p>
                <p className="branch-addr-en">📍 {branch.addressEn}</p>
                
                <div className="branch-contact">
                  <p>📞 <strong>Phone:</strong> {branch.phone}</p>
                  <p>✉️ <strong>Email:</strong> {branch.email}</p>
                </div>
              </div>

              <div className="branch-card-footer">
                <a href={branch.mapUrl} target="_blank" rel="noreferrer" className="map-link-btn">
                  🗺️ មើលផែនទី / View Map
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
