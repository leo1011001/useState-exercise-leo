import React, { useState, useEffect } from "react";

export default function Question({ question, index, total, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  // Reset local state when the question changes
  useEffect(() => {
    setSelected(null);
    setAnswered(false);
  }, [question, index]);

  const handleClick = (i) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
  };

  const getButtonStyle = (i) => {
    const base = {
      fontSize: "16px",
      padding: "10px 20px",
      margin: "5px",
      cursor: answered ? "default" : "pointer",
    };

    if (!answered) return base;

    // After answering: show the single correct answer in green,
    // and mark all other answers red.
    if (i === question.correctAnswer) {
      return { ...base, background: "#d4edda", borderColor: "#28a745", color: "#155724" }; // green
    }

    return { ...base, background: "#f8d7da", borderColor: "#dc3545", color: "#721c24" }; // red for incorrect
  };

  return (
    <div>
      <h2>Въпрос {index + 1} от {total}:</h2>
      <p>{question.text}</p>
      <div>
        {question.answers.map((answer, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            disabled={answered}
            style={getButtonStyle(i)}
          >
            {answer}
          </button>
        ))}
      </div>

      {answered && (
        <div style={{ marginTop: "20px" }}>
          <button
            onClick={() => onAnswer(selected)}
            style={{ fontSize: "16px", padding: "8px 16px", cursor: "pointer" }}
          >
            {index < total - 1 ? "Следващ въпрос" : "Покажи резултата"}
          </button>
        </div>
      )}
    </div>
  );
}
