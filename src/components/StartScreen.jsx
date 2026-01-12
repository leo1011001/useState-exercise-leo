import React from "react";

export default function StartScreen({ onStart }) {
  return (
    <div>
      <h1>Добре дошли в логическия тест!</h1>
      <button
        onClick={onStart}
        style={{ fontSize: "16px", padding: "10px 20px", cursor: "pointer" }}
      >
        Започни теста
      </button>
    </div>
  );
}
