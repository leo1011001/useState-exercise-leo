import { useState } from "react";
import "./App.css";
import StartScreen from "./components/StartScreen";
import Question from "./components/Question";
import EndScreen from "./components/EndScreen";

function App() {
  const [step, setStep] = useState("start"); // "start", "question", "end"
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      text: "Кое от изброените най-добре описва React?",
      answers: [
        "Библиотека за управление на бази данни",
        "Библиотека за изграждане на потребителски интерфейси",
        "CSS Framework",
      ],
      correctAnswer: 1,
    },
    {
      text: "Какво представлява useState в React?",
      answers: [
        "Метод за създаване на класови компоненти",
        "Hook за управление на състояния в функционални компоненти",
        "Функция за изпълнение на странични ефекти",
      ],
      correctAnswer: 1,
    },
    {
      text: "Какво е Virtual DOM в React?",
      answers: [
        "API за манипулиране на DOM елементи",
        "Лека репрезентация на реалния DOM, използвана за оптимизация",
        "Функция за рендиране на сървърна страна",
      ],
      correctAnswer: 1,
    },
    {
      text: "Каква е основната разлика между класовите и функционалните компоненти в React?",
      answers: [
        "Функционалните компоненти могат да имат състояние, а класовите – не",
        "Класовите компоненти могат да имат състояние, а функционалните – не",
        "Класовите компоненти са по-бързи от функционалните",
      ],
      correctAnswer: 1,
    },
  ];

  const startQuiz = () => {
    setStep("question");
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleAnswer = (selected) => {
    if (selected === questions[currentQuestionIndex].correctAnswer) {
      setScore((s) => s + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setStep("end");
    }
  };

  const restartQuiz = () => {
    setStep("start");
    setCurrentQuestionIndex(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {step === "start" && <StartScreen onStart={startQuiz} />}

      {step === "question" && (
        <Question
          question={questions[currentQuestionIndex]}
          index={currentQuestionIndex}
          total={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {step === "end" && (
        <EndScreen onRestart={restartQuiz} score={score} total={questions.length} />
      )}
    </div>
  );
}

export default App;
