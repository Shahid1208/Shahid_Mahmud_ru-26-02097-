function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {

  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

function show(text) {
  document.getElementById("result").textContent = "Result: " + text;
}

function calculate(operation) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;

  if (first === "" || second === "") {
    show("Please enter both numbers");
  } else {
    
    show(operation(Number(first), Number(second)));
  }
}


document.getElementById("addBtn").addEventListener("click", function () { calculate(add); });
document.getElementById("subBtn").addEventListener("click", function () { calculate(subtract); });
document.getElementById("mulBtn").addEventListener("click", function () { calculate(multiply); });
document.getElementById("divBtn").addEventListener("click", function () { calculate(divide); });