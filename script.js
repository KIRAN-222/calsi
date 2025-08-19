const expressionDisplay = document.getElementById('expression');
const answerDisplay = document.getElementById('answer');
let expression = '';

function append(value) {
  if (expression === '0' || expression === 'Error') expression = '';
  expression += value;
  expressionDisplay.textContent = expression;
  updateAnswer();
}

function updateAnswer() {
  try {
    let preview = eval(expression);
    answerDisplay.textContent = '= ' + (preview ?? '');
  } catch {
    answerDisplay.textContent = '= ';
  }
}

function clearDisplay() {
  expression = '';
  expressionDisplay.textContent = '0';
  answerDisplay.textContent = '= 0';
}

function backspace() {
  expression = expression.slice(0, -1);
  expressionDisplay.textContent = expression || '0';
  updateAnswer();
}

function finalAnswer() {
  try {
    expression = eval(expression).toString();
    expressionDisplay.textContent = expression;
    answerDisplay.textContent = '= ' + expression;
  } catch {
    expressionDisplay.textContent = 'Error';
    answerDisplay.textContent = '= ';
    expression = '';
  }
}
