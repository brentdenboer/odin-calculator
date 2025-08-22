function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}

function operate(operator, num1, num2) {
  switch (operator) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "divide":
      return divide(num1, num2);
    default:
      console.log("Operator invalid");
  }
}

function createButtonsObject() {
  const buttons = {};

  document.querySelectorAll("button").forEach((button) => {
    buttons[button.id] = button;
  });

  return buttons();
}

function main() {
  let firstInput;
  let operatorInput;
  let secondInput;
  const buttons = createButtonsObject();
}
