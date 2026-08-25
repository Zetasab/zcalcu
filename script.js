const previousOperandEl = document.getElementById('previous-operand');
const currentOperandEl = document.getElementById('current-operand');

let currentOperand = '0';
let previousOperand = '';
let operation = null;
let overwrite = true;

function updateDisplay() {
  currentOperandEl.textContent = currentOperand;
  previousOperandEl.textContent = previousOperand
    ? `${previousOperand} ${operatorSymbol(operation)}`
    : '';
}

function operatorSymbol(op) {
  switch (op) {
    case 'add': return '+';
    case 'subtract': return '−';
    case 'multiply': return '×';
    case 'divide': return '÷';
    default: return '';
  }
}

function appendNumber(number) {
  if (number === '.' && currentOperand.includes('.')) return;
  if (overwrite) {
    currentOperand = number === '.' ? '0.' : number;
    overwrite = false;
    return;
  }
  if (currentOperand === '0' && number !== '.') {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
}

function chooseOperation(op) {
  if (previousOperand !== '' && !overwrite) {
    compute();
  }
  operation = op;
  previousOperand = currentOperand;
  overwrite = true;
}

function compute() {
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return;
  let result;
  switch (operation) {
    case 'add':
      result = prev + current;
      break;
    case 'subtract':
      result = prev - current;
      break;
    case 'multiply':
      result = prev * current;
      break;
    case 'divide':
      result = current === 0 ? 'Error' : prev / current;
      break;
    default:
      return;
  }
  currentOperand = typeof result === 'number' ? trimResult(result) : result;
  operation = null;
  previousOperand = '';
  overwrite = true;
}

function trimResult(number) {
  return parseFloat(number.toFixed(10)).toString();
}

function clearAll() {
  currentOperand = '0';
  previousOperand = '';
  operation = null;
  overwrite = true;
}

function negate() {
  if (currentOperand === '0') return;
  currentOperand = currentOperand.startsWith('-')
    ? currentOperand.slice(1)
    : `-${currentOperand}`;
}

function percent() {
  currentOperand = trimResult(parseFloat(currentOperand) / 100);
}

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', () => {
    const number = button.dataset.number;
    const action = button.dataset.action;

    if (number !== undefined) {
      appendNumber(number);
    } else if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide') {
      chooseOperation(action);
    } else if (action === 'equals') {
      compute();
    } else if (action === 'clear') {
      clearAll();
    } else if (action === 'negate') {
      negate();
    } else if (action === 'percent') {
      percent();
    }

    updateDisplay();
  });
});

updateDisplay();
