function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "Nice try! Can't divide by 0";
  return a / b;
}

function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    default:
      return null;
  }
}

let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetScreen = false;

const display = document.getElementById("display");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.getElementById("equals");
const clearButton = document.getElementById("clear");
const decimalButton = document.getElementById("decimal");
const backspaceButton = document.getElementById("backspace");

function roundResult(number) {
  return Math.round(number * 100000) / 100000;
}

function resetScreen() {
  display.textContent = "";
  shouldResetScreen = false;
}

function clearAll() {
  display.textContent = "0";
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
  shouldResetScreen = false;
}

function appendDigit(digit) {
  if (display.textContent === "0" || shouldResetScreen || isNaN(Number(display.textContent)) && !display.textContent.includes(".")) {
    resetScreen();
  }
  display.textContent += digit;
}

function appendDecimal() {
  if (shouldResetScreen) resetScreen();
  if (display.textContent === "" || isNaN(Number(display.textContent))) {
    display.textContent = "0";
  }
  if (display.textContent.includes(".")) return;
  display.textContent += ".";
}

function deleteLast() {
  if (shouldResetScreen) return;
  if (display.textContent.length <= 1 || isNaN(Number(display.textContent))) {
    display.textContent = "0";
  } else {
    display.textContent = display.textContent.slice(0, -1);
  }
}

function setOperator(operator) {
  if (isNaN(Number(display.textContent))) {
    clearAll();
    return;
  }

  // Если оператор нажат повторно подряд без ввода второго числа — просто меняем оператор
  if (currentOperator !== null && shouldResetScreen) {
    currentOperator = operator;
    return;
  }

  // Если уже есть первое число и оператор, вычисляем промежуточный результат (напр. 12 + 7 - 1)
  if (currentOperator !== null) {
    evaluate();
  }

  firstNumber = display.textContent;
  currentOperator = operator;
  shouldResetScreen = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetScreen) return;

  secondNumber = display.textContent;
  const rawResult = operate(currentOperator, firstNumber, secondNumber);

  if (typeof rawResult === "string") {
    display.textContent = rawResult;
    firstNumber = "";
    currentOperator = null;
    shouldResetScreen = true;
    return;
  }

  display.textContent = roundResult(rawResult);
  firstNumber = display.textContent;
  currentOperator = null;
  shouldResetScreen = true;
}

digitButtons.forEach(btn =>
  btn.addEventListener("click", () => appendDigit(btn.dataset.digit))
);

operatorButtons.forEach(btn =>
  btn.addEventListener("click", () => setOperator(btn.dataset.op))
);

equalsButton.addEventListener("click", evaluate);
clearButton.addEventListener("click", clearAll);
decimalButton.addEventListener("click", appendDecimal);
backspaceButton.addEventListener("click", deleteLast);

// Поддержка клавиатуры
window.addEventListener("keydown", e => {
  if (e.key >= "0" && e.key <= "9") appendDigit(e.key);
  if (e.key === ".") appendDecimal();
  if (e.key === "=" || e.key === "Enter") {
    e.preventDefault();
    evaluate();
  }
  if (e.key === "Backspace") deleteLast();
  if (e.key === "Escape") clearAll();
  if (["+", "-", "*", "/"].includes(e.key)) setOperator(e.key);
});
