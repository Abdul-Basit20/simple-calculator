// calculator
const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".buttons button");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let shouldResetDisplay = false;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    // Clear Display
    if (value === "AC") {
      display.value = "";
      firstNumber = "";
      secondNumber = "";
      operator = "";
      return;
    }

    // Delete
    if (value === "DEL") {
      display.value = display.value.slice(0, -1);
      return;
    }

    // equal button
    if (value === "=") {
      if (firstNumber === "" || operator === "" || display.value === "") {
        return;
      }

      secondNumber = display.value;

      const num1 = Number(firstNumber);
      const num2 = Number(secondNumber);

      let result;

      switch (operator) {
        case "+":
          result = num1 + num2;
          break;

        case "-":
          result = num1 - num2;
          break;

        case "*":
          result = num1 * num2;
          break;

        case "/":
          result = num2 === 0 ? "Error" : num1 / num2;
          break;

        case "%":
          result = num1 % num2;
          break;
      }

      display.value = result;
      firstNumber = String(result);
      operator = "";
      shouldResetDisplay = true;
      return;
    }

    // Operators
    if (["+", "-", "*", "/", "%"].includes(value)) {
      if (display.value === "" || display.value === "Error") {
        return;
      }

      firstNumber = display.value;
      operator = value;
      shouldResetDisplay = true;
      return;
    }

    // Dot
    if (value === ".") {
      if (shouldResetDisplay) {
        display.value = "0.";
        shouldResetDisplay = false;
        return;
      }

      if (display.value.includes(".")) {
        return;
      }

      display.value = display.value === "" ? "0." : display.value + ".";
      return;
    }

    // Number Buttons
    if (shouldResetDisplay || display.value === "Error") {
      display.value = value;
      shouldResetDisplay = false;
    } else {
      display.value += value;
    }
  });
});
