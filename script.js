const display = document.getElementById("display");
let first = null;        // first number
let operator = null;     // chosen operation
let startNew = true;     // next digit starts a new number

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b === 0 ? "Cannot divide by 0" : a / b; }

function clearAll() {
  display.value = "0";
  first = null;
  operator = null;
  startNew = true;
}

function addDigit(d) {
  if (display.value === "Cannot divide by 0") clearAll();
  if (startNew) {
    display.value = d === "." ? "0." : d;
    startNew = false;
  } else if (d !== "." || !display.value.includes(".")) {
    display.value = display.value === "0" && d !== "." ? d : display.value + d;
  }
}

function deleteLast() {
  if (startNew) return;
  display.value = display.value.slice(0, -1);
  if (display.value === "" || display.value === "-") {
    display.value = "0";
    startNew = true;
  }
}

function percent() {
  if (display.value === "Cannot divide by 0") return;
  display.value = String(Number(display.value) / 100);
  startNew = false;
}

function setOperator(op) {
  if (display.value === "Cannot divide by 0") return;
  if (operator && !startNew) calculate();
  if (display.value === "Cannot divide by 0") return;
  first = Number(display.value);
  operator = op;
  startNew = true;
}

function calculate() {
  if (!operator) return;
  const second = Number(display.value);
  const operations = { "+": add, "-": subtract, "*": multiply, "/": divide };
  let result = operations[operator](first, second);
  if (typeof result === "number") result = Number(result.toPrecision(12));
  display.value = String(result);
  operator = null;
  startNew = true;
}
