import React from "react";

export default function QuizRulesModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="modal fade show"
      style={{
        display: "block",
        backgroundColor: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(5px)",
        WebkitBackdropFilter: "blur(5px)",
      }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content rounded-4 shadow-lg">
          {/* Close Button */}
          <button
            type="button"
            className="btn-close position-absolute top-0 end-0 m-3"
            onClick={onClose}
          ></button>

          {/* Modal Header */}
          <div className="modal-header border-0">
            <h2 className="modal-title fs-3 fw-bold text-dark">Quiz Rules</h2>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            {/* 10-second timer */}
            <div className="mb-4">
              <div className="bg-light p-2 fw-semibold rounded text-dark">
                10-Second Timer
              </div>
              <ul className="mt-2 small text-muted">
                <li>Each question comes with a 10-second timer.</li>
                <li>
                  If you don’t answer within the time limit, the app will
                  automatically move to the next question.
                </li>
              </ul>
            </div>

            {/* Manual navigation */}
            <div className="mb-4">
              <div className="bg-light p-2 fw-semibold rounded text-dark">
                Manual Navigation
              </div>
              <ul className="mt-2 small text-muted">
                <li>
                  You can navigate to the next question manually before the
                  timer expires.
                </li>
                <li>
                  Use the <b>"Next"</b> button to move ahead if you’re ready
                  before the timer runs out.
                </li>
              </ul>
            </div>

            {/* Final score */}
            <div>
              <div className="bg-light p-2 fw-semibold rounded text-dark">
                Final Score and Performance Message
              </div>
              <ul className="mt-2 small text-muted">
                <li>
                  After all questions are answered, your final score will be
                  displayed.
                </li>
                <li>
                  Based on your performance, you will receive a personalized
                  message:
                  <ul className="mt-2 small text-muted ms-3">
                    <li>
                      <b>Great job!</b>: If you score{" "}
                      <span className="fw-semibold">above 80%</span>.
                    </li>
                    <li>
                      <b>Well done!</b>: If you score{" "}
                      <span className="fw-semibold">between 60% and 80%</span>.
                    </li>
                    <li>
                      <b>Keep practicing!</b>: If you score{" "}
                      <span className="fw-semibold">below 60%</span>.
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer border-0">
            <button
              className="btn btn-secondary"
              onClick={onClose}
              style={{ borderRadius: "20px" }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
