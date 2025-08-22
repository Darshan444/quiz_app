// hooks/useQuiz.js
import { useState, useEffect, useCallback, useMemo } from "react";
import { quizData } from "../data/quizData";

export const useQuizHook = () => {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [userName, setUserName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(10);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSelected, setIsAnswerSelected] = useState(false);
  const [score, setScore] = useState(0);
  const [showAnswerFeedback, setShowAnswerFeedback] = useState(false);

  // Reset when moving to next question
  useEffect(() => {
    if (currentScreen === "quiz") {
      setTimeLeft(10);
      setSelectedAnswer(null);
      setIsAnswerSelected(false);
      setShowAnswerFeedback(false);
    }
  }, [currentQuestionIndex, currentScreen]);

  // category select
  const handleCategorySelect = useCallback((categoryId) => {
    const category = quizData.categories.find((cat) => cat.id === categoryId);
    setSelectedCategory(category);
  }, []);

  //start quiz
  const handleStartQuiz = useCallback(() => {
    if (!userName.trim()) {
      alert("Please enter your full name");
      return;
    }
    if (!selectedCategory) {
      alert("Please select a topic");
      return;
    }
    setCurrentScreen("quiz");
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setScore(0);
  }, [userName, selectedCategory]);

  // answer select
  const handleAnswerSelect = useCallback(
    (answerIndex) => {
      if (isAnswerSelected) return;

      setSelectedAnswer(answerIndex);
      setIsAnswerSelected(true);
      setShowAnswerFeedback(true);

      const currentQuestion = selectedCategory.questions[currentQuestionIndex];
      const isCorrect = answerIndex === currentQuestion.correctAnswer;

      const newAnswer = {
        questionId: currentQuestion.id,
        selectedAnswer: answerIndex,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect,
        timeUsed: 10 - timeLeft,
      };

      setUserAnswers((prev) => [...prev, newAnswer]);
      if (isCorrect) setScore((s) => s + 1);
    },
    [isAnswerSelected, selectedCategory, currentQuestionIndex, timeLeft]
  );

  //next question
  const handleNextQuestion = useCallback(() => {
    if (!isAnswerSelected && currentScreen === "quiz") {
      const currentQuestion = selectedCategory.questions[currentQuestionIndex];
      const newAnswer = {
        questionId: currentQuestion.id,
        selectedAnswer: null,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect: false,
        timeUsed: 10,
      };
      setUserAnswers((prev) => [...prev, newAnswer]);
    }

    setCurrentQuestionIndex((i) =>
      i < selectedCategory.questions.length - 1 ? i + 1 : i
    );

    if (currentQuestionIndex >= selectedCategory.questions.length - 1) {
      setCurrentScreen("result");
    }
  }, [isAnswerSelected, currentScreen, currentQuestionIndex, selectedCategory]);

  //skip option
  const handleSkipQuestion = useCallback(() => {
    const currentQuestion = selectedCategory.questions[currentQuestionIndex];
    const newAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: null,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect: false,
      timeUsed: 10 - timeLeft,
    };
    setUserAnswers((prev) => [...prev, newAnswer]);

    if (currentQuestionIndex < selectedCategory.questions.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
    } else {
      setCurrentScreen("result");
    }
  }, [currentQuestionIndex, selectedCategory, timeLeft]);

  // reset all
  const resetQuiz = useCallback(() => {
    setCurrentScreen("welcome");
    setUserName("");
    setSelectedCategory(null);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setTimeLeft(10);
    setSelectedAnswer(null);
    setIsAnswerSelected(false);
    setScore(0);
    setShowAnswerFeedback(false);
  }, []);

  const exitQuiz = resetQuiz;

  const percentage = useMemo(() => {
    if (!selectedCategory) return 0;
    return (score / selectedCategory.questions.length) * 100;
  }, [score, selectedCategory]);

  const scoreFeedback = useMemo(
    () => ({
      message: percentage >= 80 ? "CONGRATULATION" : "KEEP PRACTICING!",
      emoji: percentage >= 80 ? "✓" : "☹",
      color: percentage >= 80 ? "#22c55e" : "#b8860b",
      subtext:
        percentage >= 80
          ? "You successfully completed the Quiz and holds"
          : "You successfully completed the Quiz but you need to",
      phrase: percentage >= 80 ? "Great job!" : "",
    }),
    [percentage]
  );

  // Timer
  useEffect(() => {
    if (currentScreen === "quiz" && timeLeft > 0 && !isAnswerSelected) {
      const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (timeLeft === 0 && currentScreen === "quiz") {
      handleNextQuestion();
    }
  }, [timeLeft, currentScreen, isAnswerSelected, handleNextQuestion]);

  return {
    currentScreen,
    userName,
    setUserName,
    selectedCategory,
    currentQuestionIndex,
    userAnswers,
    timeLeft,
    selectedAnswer,
    isAnswerSelected,
    score,
    showAnswerFeedback,
    percentage,
    handleCategorySelect,
    handleStartQuiz,
    handleAnswerSelect,
    handleNextQuestion,
    handleSkipQuestion,
    resetQuiz,
    exitQuiz,
    scoreFeedback,
  };
};
