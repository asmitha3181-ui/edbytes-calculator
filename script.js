function getNumbers() {
    const first = document.getElementById("num1").value.trim();
    const second = document.getElementById("num2").value.trim();

    if (first === "" || second === "") {
        showResult("Please enter both numbers.");
        return null;
    }

    const num1 = Number(first);
    const num2 = Number(second);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        showResult("Please enter valid numbers.");
        return null;
    }

    return { num1, num2 };
}

function showResult(message) {
    document.getElementById("result").textContent = message;
}

function add() {
    const numbers = getNumbers();
    if (numbers === null) return;

    showResult("Result: " + (numbers.num1 + numbers.num2));
}

function subtract() {
    const numbers = getNumbers();
    if (numbers === null) return;

    showResult("Result: " + (numbers.num1 - numbers.num2));
}

function multiply() {
    const numbers = getNumbers();
    if (numbers === null) return;

    showResult("Result: " + (numbers.num1 * numbers.num2));
}

function divide() {
    const numbers = getNumbers();
    if (numbers === null) return;

    if (numbers.num2 === 0) {
        showResult("Cannot divide by zero!");
        return;
    }

    showResult("Result: " + (numbers.num1 / numbers.num2));
}