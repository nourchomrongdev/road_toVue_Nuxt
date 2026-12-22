const result = document.getElementById("result");
const clearButton = document.getElementById("clear");
const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const form = document.getElementById("calculator-form");

let firstNumber = "";
let operator = "";
let secondNumber = "";
let isSecondNumber = false;

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        const number = button.dataset.number;

        if (!isSecondNumber) {
            firstNumber += number;
            result.value = firstNumber;
        } else {
            secondNumber += number;
            result.value = secondNumber;
        }
    });
});

operationButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (firstNumber === "") {
            alert("Please enter the first number!");
            return;
        }

        operator = button.dataset.operation;
        isSecondNumber = true;
    });
});

form.addEventListener("submit", event => {
    event.preventDefault();

    if (firstNumber === "" || secondNumber === "" || operator === "") {
        alert("Please enter two numbers and select an operation!");
        return;
    }

    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);

    let calculationResult;

    switch (operator) {
        case "add":
            calculationResult = num1 + num2;
            break;
        case "subtract":
            calculationResult = num1 - num2;
            break;
        case "multiply":
            calculationResult = num1 * num2;
            break;
        case "divide":
            if (num2 === 0) {
                alert("Error: Division by zero is not allowed!");
                return;
            }
            calculationResult = num1 / num2;
            break;
        default:
            alert("Error: Invalid operation!");
            return;
    }

    result.value = calculationResult;
});

clearButton.addEventListener("click", () => {
    firstNumber = "";
    operator = "";
    secondNumber = "";
    isSecondNumber = false;
    result.value = "";
});



