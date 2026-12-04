const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-operand");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right-operand");

function parseNonNegativeInt(rawValue) {
  const trimmed = rawValue.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const num = Number(trimmed);
  return Number.isSafeInteger(num) && num >= 0 ? num : null;
}

function calculate(a, op, b) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return a / b;
    case "%":
      return a % b;
    default:
      return null;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const left = parseNonNegativeInt(leftInput.value);
  const right = parseNonNegativeInt(rightInput.value);
  const op = operatorSelect.value;

  if (left === null || right === null) {
    alert("Error :(");
    return;
  }

  if ((op === "/" || op === "%") && right === 0) {
    alert("It’s over 9000!");
    return;
  }

  const result = calculate(left, op, right);
  console.log(result);
  alert(result);
});

setInterval(() => {
  alert("Please, use me...");
}, 30000);
