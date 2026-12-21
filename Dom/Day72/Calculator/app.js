// ----- Get elements from the page -----
const keys = document.getElementById("keys");
const display = document.getElementById("current");
const history = document.getElementById("history");

// ----- State -----
let expression = "";        // what the user typed, for example "38670/50000"
let justCalculated = false; // true right after pressing "="

// ----- Helpers -----

// is this character one of + - * / ?
function isOperator(char) {
  return "+-*/".includes(char);
}

// "5*3/2" -> "5×3÷2"  (nicer symbols for the screen)
function prettify(text) {
  return text.replaceAll("*", "×").replaceAll("/", "÷").replaceAll("-", "−");
}

// solve the expression with eval()
function solve() {
  let exp = expression;

  // "5+" cannot be solved, so remove the operator at the end -> "5"
  if (isOperator(exp.slice(-1))) {
    exp = exp.slice(0, -1);
  }

  try {
    return eval(exp);
  } catch (error) {
    return NaN;
  }
}

// turn a result into text, or "Error" (for example 5 / 0 = Infinity)
function resultToText(result) {
  if (!isFinite(result)) return "Error";
  return String(Number(result.toFixed(8))); // 0.1 + 0.2 -> 0.3
}

// ----- Show things on screen -----
function updateScreen() {
  const text = prettify(expression) || "0";
  display.textContent = text;

  // make the font smaller when the text is long
  if (text.length > 16) {
    display.className = "current xs";
  } else if (text.length > 11) {
    display.className = "current sm";
  } else if (text.length > 7) {
    display.className = "current md";
  } else {
    display.className = "current";
  }
}

// ----- Button actions -----
function addValue(value) {
  // after "=": a number starts a new sum, an operator continues with the result
  if (justCalculated) {
    if (!isOperator(value)) expression = "";
    history.textContent = "";
    justCalculated = false;
  }

  if (expression.length >= 20) return; // keep it short enough for the screen

  // the number we are typing right now (the part after the last operator)
  const lastNumber = expression.split(/[+\-*/]/).pop();

  if (isOperator(value)) {
    if (expression === "") return; // can't start with an operator

    // two operators in a row: replace the old one  ("5+" then "*" -> "5*")
    if (isOperator(expression.slice(-1))) {
      expression = expression.slice(0, -1);
    }
  } else if (value === ".") {
    if (lastNumber.includes(".")) return; // already has a dot
    if (lastNumber === "") value = "0.";  // "." alone becomes "0."
  } else if (lastNumber === "0") {
    expression = expression.slice(0, -1); // "0" then "5" -> "5", not "05"
  }

  expression = expression + value;
}

function calculate() {
  if (expression === "") return;

  const sum = expression;
  expression = resultToText(solve());

  history.textContent = prettify(sum) + " =";
  justCalculated = true;
}

function percent() {
  if (expression === "") return;
  expression = resultToText(solve() / 100);
  justCalculated = true;
}

function negate() {
  if (expression === "") return;
  expression = resultToText(solve() * -1);
  justCalculated = true;
}

function deleteLast() {
  expression = expression.slice(0, -1);
}

function clearAll() {
  expression = "";
  justCalculated = false;
  history.textContent = "";
}

// ----- THE ONLY EVENT (event delegation) -----
// One click listener on the parent (#keys) handles every button.
// event.target tells us which button was really clicked.
keys.addEventListener("click", function (event) {
  const button = event.target;

  // ignore clicks on the gaps between buttons
  if (button.tagName !== "BUTTON") return;

  // after an "Error" start again from an empty screen
  if (expression === "Error") expression = "";

  const value = button.dataset.value;
  const action = button.dataset.action;

  if (value !== undefined) addValue(value);
  else if (action === "equals") calculate();
  else if (action === "clear") clearAll();
  else if (action === "delete") deleteLast();
  else if (action === "percent") percent();
  else if (action === "negate") negate();

  updateScreen();
});

updateScreen();
