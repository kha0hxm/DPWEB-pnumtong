$(function () {
  function parseNonNegativeInt(rawValue) {
    const trimmed = String(rawValue).trim();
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

  $("#calc-form").on("submit", function (event) {
    event.preventDefault();

    const left = parseNonNegativeInt($("#left-operand").val());
    const right = parseNonNegativeInt($("#right-operand").val());
    const op = $("#operator").val();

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

  setInterval(function () {
    alert("Please, use me...");
  }, 30000);
});
