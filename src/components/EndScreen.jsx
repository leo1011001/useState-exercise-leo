import React from "react";

export default function EndScreen({ onRestart, score, total }) {
  return (
    <div>
      <h1>Тестът е завършен!</h1>
      <h2>Резултат: {score} / {total}</h2>
      <button
        onClick={onRestart}
        style={{ fontSize: "16px", padding: "10px 20px", cursor: "pointer" }}
      >
        Започни отначало
      </button>
    </div>
  );
}
