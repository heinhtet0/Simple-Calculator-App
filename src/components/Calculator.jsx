import Display from "./Display";
import ButtonGrid from "./ButtonGrid";
import { useState, useEffect } from "react";
import { evaluate } from "mathjs";

export default function Calculator() {
    const [input, setInput] = useState("");
    const [history, setHistory] = useState("");
    const [historyList, setHistoryList] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const [dark, setDark] = useState(false);

const handleClick = (value) => {
    // CLEAR ALL (AC)
    if (value === "AC") {
        setInput("");
        setHistory("");
        setHistoryList([]);
        return;
    }

    // CLEAR (C)
    if (value === "C") {
        setInput("");
        setHistory("");
    return;
    }

    // +/- toggle
    if (value === "+/-") {
        if (!input) return;
        setInput((parseFloat(input) * -1).toString());
        return;
    }

    // percent
    if (value === "%") {
        if (!input) return;
        setInput((parseFloat(input) / 100).toString());
        return;
    }

    // backspace
    if (value === "⌫") {
        if (!input || input === "Error") {
            setInput("");
            return;
        }
        setInput((prev) => prev.slice(0, -1));
        return;
    }

    // scientific functions
    if (value === "sin" || value === "cos" || value === "tan") {
        if (!input) return;
        try {
            let expression = input
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .trim();

            if (!expression) return;
            if (["+", "-", "*", "/"].includes(expression.slice(-1))) return;

            const result = evaluate(`${value}(${expression})`);
            const formattedResult = parseFloat(result.toPrecision(12));

            setHistory(`${value}(${input}) =`);
            setInput(formattedResult.toString());
            setHistoryList((prev) => [
                ...prev,
                `${value}(${input}) = ${formattedResult}`
            ]);
        } catch {
            setInput("Error");
        }
        return;
    }

    // square root
    if (value === "√") {
        if (!input) return;
        try {
            let expression = input
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .trim();

            if (!expression) return;
            if (["+", "-", "*", "/"].includes(expression.slice(-1))) return;

            const result = evaluate(`sqrt(${expression})`);
            const formattedResult = parseFloat(result.toPrecision(12));

            setHistory(`√(${input}) =`);
            setInput(formattedResult.toString());
            setHistoryList((prev) => [
                ...prev,
                `√(${input}) = ${formattedResult}`
            ]);
        } catch {
            setInput("Error");
        }
        return;
    }

    // square
    if (value === "x²") {
        if (!input) return;
        try {
            let expression = input
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .trim();

            if (!expression) return;
            if (["+", "-", "*", "/"].includes(expression.slice(-1))) return;

            const result = evaluate(`(${expression})^2`);
            const formattedResult = parseFloat(result.toPrecision(12));

            setHistory(`${input}² =`);
            setInput(formattedResult.toString());
            setHistoryList((prev) => [
                ...prev,
                `${input}² = ${formattedResult}`
            ]);
        } catch {
            setInput("Error");
        }
        return;
    }

    // EQUAL
    if (value === "=") {
        try {
            let expression = input
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .trim();

        // ❗ prevent empty or invalid ending
        if (!expression) return;
        if (["+", "-", "*", "/"].includes(expression.slice(-1))) return;

        const result = evaluate(expression);
        
        // Format result to avoid floating-point precision issues
        const formattedResult = parseFloat(result.toPrecision(12));

        setHistory(input + " =");
        setInput(formattedResult.toString());

        setHistoryList((prev) => [
            ...prev,
            `${input} = ${result}`
        ]);
        } catch {
        setInput("Error");
        }
        return;
    }

    // prevent double operator
    const lastChar = input.slice(-1);
    if (
        ["+", "-", "×", "÷"].includes(lastChar) &&
        ["+", "-", "×", "÷"].includes(value)
    ) {
        return;
    }

    // prevent multiple dots in the current number segment
    if (value === ".") {
        const lastNumber = input.split(/[\+\-×÷\(\)]/).pop();
        if (lastNumber.includes(".")) return;
    }

    // fix error state
    if (input === "Error") {
        setInput(value);
    } else {
        setInput(input + value);
    }
    };

  // LOAD history
useEffect(() => {
    const saved = localStorage.getItem("calc-history");
    if (saved) setHistoryList(JSON.parse(saved));
}, []);

  // SAVE history
useEffect(() => {
    localStorage.setItem("calc-history", JSON.stringify(historyList));
}, [historyList]);

// KEYBOARD SUPPORT
useEffect(() => {
    const handleKey = (e) => {
    // ENTER
    if (e.key === "Enter") {
        e.preventDefault();
        handleClick("=");
        return;
    }

    // NUMBERS
    if (!isNaN(e.key)) {
        handleClick(e.key);
        return;
    }

    // OPERATORS
    if (["+", "-", "*", "/"].includes(e.key)) {
        handleClick(
        e.key === "*" ? "×" :
        e.key === "/" ? "÷" :
        e.key
        );
        return;
    }

    // BACKSPACE
    if (e.key === "Backspace") {
        setInput((prev) => prev.slice(0, -1));
        return;
    }

    // DOT
    if (e.key === ".") {
        handleClick(".");
    }
};

window.addEventListener("keydown", handleKey);
return () => window.removeEventListener("keydown", handleKey);
}, [input]);

return (
    <div className={dark ? "calculator dark" : "calculator"}>

    <Display
        input={input}
        history={history}
        showHistory={showHistory}
        setShowHistory={setShowHistory}
        dark={dark}
        setDark={setDark}
        historyList={historyList}
        handleHistoryClick={(item) => {
            setInput(item.result);
            setHistory(item.calculation + " =");
            setShowHistory(false);
        }}
        clearHistory={() => {
            setHistoryList([]);
            setHistory("");
        }}
    />

    <ButtonGrid handleClick={handleClick} />

    </div>
);
}