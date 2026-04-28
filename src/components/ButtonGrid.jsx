import Button from "./Button";

const buttons = [
  "sin", "cos", "tan", "AC",
  "x²", "C", "+/-", "%",
  "√", "(", ")", "÷",
  "7", "8", "9", "×",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "="
];

export default function ButtonGrid({ handleClick }) {
  return (
    <div className="buttons">
      {buttons.map((btn, i) => (
        <Button key={i} value={btn} onClick={handleClick} />
      ))}
    </div>
  );
}