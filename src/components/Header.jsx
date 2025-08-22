import React from "react";

export default function Header() {
  return (
    <div className="container-fluid">
      <div className="row">
        <div
          className="col-12 py-3"
          style={{
            backgroundColor: "white",
            borderBottom: "1px solid #4c4c4cff",
          }}
        >
          <div className="container">
            <h4 className="mb-0">
              <span style={{ color: "#dc3545" }}>QUIZ</span>
              <span style={{ color: "#dc3545", fontWeight: "bold" }}>
                Mania
              </span>
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}
