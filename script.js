
const previousOperandTextElement = document.querySelector('.previous-operand');
const currentOperandTextElement = document.querySelector('.current-operand');
const buttons = document.querySelectorAll('.calculator-grid button');

let currentOperand = '';
let previousOperand = '';
let operation = undefined;

function clear() {
  currentOperand = '';
  previousOperand = '';
  operation = undefined;
}
function deleteNumber() {
  currentOperand = currentOperand.toString().slice(0, -1);
}
function appendNumber(number) {
  if (number === '.' && currentOperand.includes('.')) return;
  currentOperand = currentOperand.toString() + number.toString();
}
function chooseOperation(op) {
  if (currentOperand === '') return;
  if (previousOperand !== '') {
    compute();
  }
  operation = op;
  previousOperand = currentOperand;
  currentOperand = '';
}
function compute() {
  let computation;
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return;

  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '*':
      computation = prev * current;
      break;
    case '/':
      computation = prev / current;
      break;
    default:
      return;
  }
  currentOperand = computation;
  operation = undefined;
  previousOperand = '';
}
function updateDisplay() {
  currentOperandTextElement.innerText = currentOperand;
  if (operation != null) {
    previousOperandTextElement.innerText = `${previousOperand} ${operation}`;
  } else {
    previousOperandTextElement.innerText = '';
  }
}
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.innerText;

    if (value >= '0' && value <= '9' || value === '.') {
      appendNumber(value);
    } else if (value === '+' || value === '-' || value === '*' || value === '/') {
      chooseOperation(value);
    } else if (value === '=') {
      compute();
    } else if (value === 'AC') {
      clear();
    } else if (value === 'DEL') {
      deleteNumber();
    }

    updateDisplay();
  });
});
