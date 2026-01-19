// function std(name){
//   document.write(`<h1>welcome ${name}</h1>`)
// }

// std(prompt("Enter Your Name"))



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
if (b === 0) {
        return "Error: Division by zero";
}
    return a / b;
}

function power(a, b) {
    return a ** b;   
}

function calculator() {
    let num1 = parseInt(prompt("Enter first number:"));
    let operator = prompt("Enter operator (+, -, *, /, ^):");
    let num2 = parseInt(prompt("Enter second number:"));
    let result;

if (operator === "+") {
        result = add(num1, num2);
} else if (operator === "-") {
    result = subtract(num1, num2);
} else if (operator === "*") {
        result = multiply(num1, num2);
} else if (operator === "/") {
        result = divide(num1, num2);
} else if (operator === "^") {
        result = power(num1, num2);
} else {
        result = "Invalid operator";
    }

    document.write("Result: " + result);
}


calculator();

