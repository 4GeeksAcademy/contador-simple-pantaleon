import React from "react";


export default function SecondsCounter({ seconds = 0 }) {
  const digits = seconds.toString().padStart(6, "0").split("");

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 ">
      <div className="d-flex gap-2 p-3 bg-secondary-subtle rounded-3 shadow ">
        
        <div>
          <div
            className="bg-dark text-light fw-bold fs-3 rounded px-3 py-2 d-flex justify-content-center align-items-center"
            style={{ width: "3rem", height: "3rem" }}
            aria-hidden="true"
          >
            <i className="fa-regular fa-clock"></i>
          </div>
        </div>

        
        {digits.map((d, i) => (
          <div key={i}>
            <div
              className="bg-dark text-light fw-bold fs-3 rounded px-3 py-2 text-center"
              style={{ width: "3rem", height: "3rem" }}
            >
              {d}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}