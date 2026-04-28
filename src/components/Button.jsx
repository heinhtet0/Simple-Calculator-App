export default function Button({ value, onClick }) {
  const isOperator = ["÷", "×", "-", "+", "="].includes(value);
  const isSpecial = ["C", "AC", "+/-", "%", "√", "(", ")", "x²", "⌫", "sin", "cos", "tan"].includes(value);

  return (
    <button
      className={`btn ${isOperator ? "operator" : ""} ${isSpecial ? "special" : ""} ${value === "0" ? "zero" : ""} ${value === "=" ? "equals" : ""}`}
      onClick={() => onClick(value)}
    >
      {value}
    </button>
  );
}