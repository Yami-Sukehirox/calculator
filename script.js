
const display = document.getElementById("display");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearButton = document.querySelector('[data-action="clear"]');
const decimalButton = document.querySelector('[data-action="decimal"]');
const calculateButton = document.querySelector('[data-action="calculate"]');

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        const number = button.dataset.number;

        if (waitingForSecondNumber) {
            display.textContent = number;
            waitingForSecondNumber = false;
        } else if (display.textContent === "0") {
            display.textContent = number;
        } else {
            display.textContent += number;
        }
    });
});

clearButton.addEventListener("click", () => {
    display.textContent = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
});

decimalButton.addEventListener("click", () => {
    if (waitingForSecondNumber) {
        display.textContent = "0.";
        waitingForSecondNumber = false;
    } else if (!display.textContent.includes(".")) {
        display.textContent += ".";
    }
});

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        firstNumber = Number(display.textContent);
        operator = button.dataset.operator;
        waitingForSecondNumber = true;
    });
});

calculateButton.addEventListener("click", () => {
    if (firstNumber === null || operator === null || waitingForSecondNumber) {
        return;
    }

    const secondNumber = Number(display.textContent);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                display.textContent = "Error";
                firstNumber = null;
                operator = null;
                waitingForSecondNumber = true;
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    display.textContent = String(Number(result.toPrecision(12)));

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;
});
