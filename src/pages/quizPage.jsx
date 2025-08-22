import React from "react";
import "./quizPage.css";

export default function QuizPage(props) {
  const {
    selectedCategory,
    currentQuestionIndex,
    exitQuiz,
    timeLeft,
    selectedAnswer,
    showAnswerFeedback,
    handleAnswerSelect,
    isAnswerSelected,
    handleNextQuestion,
    handleSkipQuestion,
  } = props;

  const currentQuestion = selectedCategory.questions[currentQuestionIndex];
  const totalQuestions = selectedCategory.questions.length;

  return (
    <div className="quiz-page">
      <div className="container-fluid quiz-header">
        <div className="container d-flex justify-content-between align-items-center">
          <h4 className="quiz-logo">
            <span>QUIZ</span>
            <span>Mania</span>
          </h4>
          <button
            className="btn btn-outline-danger exit-btn"
            onClick={exitQuiz}
          >
            Exit Quiz
          </button>
        </div>
      </div>

      <div className="container mt-4">
        <div className="row mb-4">
          <div className="col-6">
            <div className="progress-container">
              <span className="progress-current">
                {currentQuestionIndex + 1}
              </span>
              <span className="progress-total">/{totalQuestions}</span>
              <div className="ms-3 flex-grow-1">
                <div className="progress" style={{ height: "8px" }}>
                  <div
                    className="progress-bar progress-bar-custom"
                    style={{
                      width: `${
                        ((currentQuestionIndex + 1) / totalQuestions) * 100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-6 text-end">
            <span className="timer">
              0:{timeLeft < 10 ? "0" + timeLeft : timeLeft}
            </span>
          </div>
        </div>

        <div className="question-box">
          <h3 className="question-text">
            {currentQuestionIndex + 1}. {currentQuestion.question}
          </h3>
        </div>

        <div className="mb-5">
          {currentQuestion.options.map((option, index) => {
            let optionClass = "option";
            if (selectedAnswer === index) {
              if (
                showAnswerFeedback &&
                index === currentQuestion.correctAnswer
              ) {
                optionClass += " correct";
              } else if (
                showAnswerFeedback &&
                index !== currentQuestion.correctAnswer
              ) {
                optionClass += " wrong";
              } else {
                optionClass += " selected";
              }
            } else if (
              showAnswerFeedback &&
              index === currentQuestion.correctAnswer
            ) {
              optionClass += " correct";
            }

            return (
              <div
                key={index}
                className={optionClass}
                onClick={() => handleAnswerSelect(index)}
              >
                <div className="d-flex align-items-center">
                  <input
                    type="radio"
                    name="answer"
                    checked={selectedAnswer === index}
                    onChange={() => handleAnswerSelect(index)}
                    className="me-3"
                    disabled={isAnswerSelected}
                  />
                  <span>{option}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="d-flex justify-content-between">
          <button
            className="btn btn-lg next-btn"
            onClick={handleNextQuestion}
            disabled={!isAnswerSelected}
            style={{
              backgroundColor: isAnswerSelected ? "#dc3545" : "#d6d8db",
              color: "white",
              border: "none",
              borderRadius: "25px",
            }}
          >
            Next
          </button>

          <button
            className="btn btn-link skip-btn"
            onClick={handleSkipQuestion}
            disabled={isAnswerSelected}
          >
            Skip this question
          </button>
        </div>
      </div>
    </div>
  );
}
