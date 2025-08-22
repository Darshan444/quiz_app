import React from "react";
import "./result.css";

export default function Result(props) {
  const {
    selectedCategory,
    userAnswers,
    score,
    userName,
    resetQuiz,
    scoreFeedback,
  } = props;

  const totalQuestions = selectedCategory.questions.length;
  const incorrectAnswers = userAnswers.filter(
    (answer) => answer.selectedAnswer !== null && !answer.isCorrect
  ).length;
  const unansweredQuestions = userAnswers.filter(
    (answer) => answer.selectedAnswer === null
  ).length;
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="result-page">

      <div className="container-fluid result-header">
        <div className="container d-flex justify-content-between align-items-center">
          <h4 className="result-logo mb-0">
            <span>QUIZ</span>
            <span>Mania</span>
          </h4>
          <div className="d-flex align-items-center">
            <div className="user-badge me-2">R</div>
            <span>{userName}</span>
          </div>
        </div>
      </div>

      
      <div className="container text-center result-container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
        
            <div className="mb-4">
              <div
                className={`result-emoji ${
                  percentage >= 80 ? "success" : "fail"
                }`}
              >
                {scoreFeedback.emoji}
              </div>
            </div>

            <h1 className="result-message">{scoreFeedback.message}</h1>
            <p className="result-subtext">{scoreFeedback.getScoreSubtext}</p>

            <div className="mb-4">
              <div
                className="score-circle"
                style={{ color: scoreFeedback.color }}
              >
                {percentage}%
              </div>
              {scoreFeedback.phrase && (
                <div className="score-phrase">{scoreFeedback.phrase}</div>
              )}
            </div>

           
            <div className="result-summary">
              <div className="result-summary-title">
                Out of {totalQuestions} questions
              </div>
              <div className="d-flex justify-content-center align-items-center gap-4">
                <span className="correct">
                  <strong>{score}</strong> Correct
                </span>
                <span className="incorrect">
                  <strong>{incorrectAnswers}</strong> Incorrect
                </span>
                <span className="unanswered">
                  <strong>{unansweredQuestions}</strong> Not answered
                </span>
              </div>
            </div>

        
            <button className="btn btn-lg retake-btn" onClick={resetQuiz}>
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
