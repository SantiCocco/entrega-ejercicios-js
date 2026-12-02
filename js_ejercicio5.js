const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultBox = document.getElementById('result');
const errorElement = document.querySelector('.error');
const sumButton = document.getElementById('sum');
const subtractButton = document.getElementById('subtract');
const multiplyButton = document.getElementById('multiply');
const divideButton = document.getElementById('divide');

function showError(message) {
  errorElement.textContent = message;
  resultBox.textContent = '';
}

function clearError() {
  errorElement.textContent = '';
}

function calculate(operation) {
  const num1 = parseFloat(num1Input.value);
  const num2 = parseFloat(num2Input.value);

  if (isNaN(num1) || isNaN(num2)) {
    showError('Por favor, ingrese valores válidos.');
    return;
  }

  clearError();

  let result;
  switch (operation) {
    case 'sum':
      result = num1 + num2;
      break;
    case 'subtract':
      result = num1 - num2;
      break;
    case 'multiply':
      result = num1 * num2;
      break;
    case 'divide':
      if (num2 === 0) {
        showError('No se puede dividir por cero.');
        return;
      }
      result = num1 / num2;
      break;
    default:
      showError('Operación no válida.');
      return;
  }

  resultBox.textContent = `${result}`;
}

sumButton.addEventListener('click', () => calculate('sum'));
subtractButton.addEventListener('click', () => calculate('subtract'));
multiplyButton.addEventListener('click', () => calculate('multiply'));
divideButton.addEventListener('click', () => calculate('divide'));