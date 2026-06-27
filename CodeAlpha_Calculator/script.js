
const display = document.getElementById('display');
const keys = document.querySelector('.keys');

let currentValue = '0';
let previousValue = null;
let currentOperator = null;
let shouldResetScreen = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function clearAll() {
  currentValue = '0';
  previousValue = null;
  currentOperator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteLast() {
  if (shouldResetScreen) return;
  if (currentValue.length === 1) {
    currentValue = '0';
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  updateDisplay();
}

function appendNumber(number) {
  if (shouldResetScreen) {
    currentValue = number === '.' ? '0.' : number;
    shouldResetScreen = false;
  } else {
    if (number === '.' && currentValue.includes('.')) return;
    if (currentValue === '0' && number !== '.') {
      currentValue = number;
    } else {
      currentValue += number;
    }
  }
  updateDisplay();
}

function chooseOperator(operator) {
  if (currentOperator !== null) {
    calculate();
  }
  previousValue = currentValue;
  currentOperator = operator;
  shouldResetScreen = true;
}

function calculate() {
  if (currentOperator === null || previousValue === null) return;

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let result;

  if (isNaN(a) || isNaN(b)) return;

  switch (currentOperator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      if (b === 0) {
        currentValue = 'Error';
        updateDisplay();
        previousValue = null;
        currentOperator = null;
        shouldResetScreen = true;
        return;
      }
      result = a / b;
      break;
    default:
      return;
  }

  currentValue = result.toString();
  updateDisplay();
  previousValue = null;
  currentOperator = null;
  shouldResetScreen = true;
}

// Handle button clicks
keys.addEventListener('click', (event) => {
  const button = event.target;

  if (!button.matches('button')) return;

  if (button.dataset.number !== undefined) {
    appendNumber(button.dataset.number);
  } else if (button.dataset.operator !== undefined) {
    chooseOperator(button.dataset.operator);
  } else if (button.dataset.action === 'clear') {
    clearAll();
  } else if (button.dataset.action === 'delete') {
    deleteLast();
  } else if (button.dataset.action === 'equals') {
    calculate();
  }
});