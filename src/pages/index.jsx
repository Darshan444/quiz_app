import React, { useEffect, useMemo } from "react";
import QuizWelcomePage from "./quizWelcomePage";
import QuizPage from "./quizPage";
import Result from "./result";
import { useQuizHook } from "../hooks/useQuizHook";

const QuizApplication = () => {
  // Add Bootstrap only once
  useEffect(() => {
    if (!document.querySelector("#bootstrap-css")) {
      const link = document.createElement("link");
      link.id = "bootstrap-css";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css";
      document.head.appendChild(link);
    }
  }, []);

  //Custom hook
  const quiz = useQuizHook();

  // home screen
  const welcomeScreen = useMemo(
    () => <QuizWelcomePage {...quiz} />,
    [quiz.userName, quiz.selectedCategory]
  );

  // quiz screen
  const quizScreen = useMemo(
    () => <QuizPage {...quiz} />,
    [
      quiz.selectedCategory,
      quiz.currentQuestionIndex,
      quiz.timeLeft,
      quiz.selectedAnswer,
      quiz.isAnswerSelected,
      quiz.showAnswerFeedback,
    ]
  );

  //result screen
  const resultScreen = useMemo(
    () => <Result {...quiz} />,
    [quiz.score, quiz.userAnswers, quiz.selectedCategory, quiz.userName]
  );

  // Render correct screen
  if (quiz.currentScreen === "welcome") return welcomeScreen;
  if (quiz.currentScreen === "quiz") return quizScreen;
  if (quiz.currentScreen === "result") return resultScreen;

  return null;
};

export default QuizApplication;
