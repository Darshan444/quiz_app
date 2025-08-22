import React, { useState } from "react";
import Header from "../components/Header";
import QuizRulesModal from "../components/QuizRulesModal";
import "./quizWelcomePage.css";

export default function QuizWelcomePage(props) {
  const {
    userName,
    setUserName,
    selectedCategory,
    handleCategorySelect,
    handleStartQuiz,
  } = props;
  const [open, setOpen] = useState(false);

  return (
    <div className="quiz-page">
      <Header />

      <div className="container" style={{ marginTop: "80px" }}>
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h1 className="quiz-title">
              Welcome to <span>QUIZ</span>
              <span> Mania</span>
            </h1>

            <div className="rules-box">
              <p>Please read all the rules about this quiz before you start.</p>
              <p className="rules-link" onClick={() => setOpen(true)}>
                Quiz rules
              </p>
              <QuizRulesModal open={open} onClose={() => setOpen(false)} />
            </div>

            <div className="mb-4 text-left">
              <label className="input-label">Full name</label>
              <input
                type="text"
                className="form-control form-control-lg name-input"
                placeholder="Full name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div className="mb-4 text-left">
              <label className="topic-label">
                Please select topic to continue
              </label>
              <div className="row g-3">
                {[
                  { id: "js_basics", label: "Javascript Basic" },
                  { id: "angular_basic", label: "Angular Basic" },
                  { id: "react_advance", label: "React.js Advance" },
                  { id: "flutter", label: "Flutter" },
                ].map((topic) => (
                  <div key={topic.id} className="col-md-6">
                    <div
                      className={`topic-option ${
                        selectedCategory?.id === topic.id ? "active" : ""
                      }`}
                      onClick={() => handleCategorySelect(topic.id)}
                    >
                      <div className="d-flex align-items-center">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory?.id === topic.id}
                          onChange={() => handleCategorySelect(topic.id)}
                          className="me-2"
                        />
                        {topic.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn btn-lg start-btn" onClick={handleStartQuiz}>
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
