const display = document.getElementById('display');

function appendValue(value) {
  if (display.innerText === '0' || display.innerText === 'Error') {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = '0';
}

function cancelLast() {
  let current = display.innerText;
  display.innerText = current.length > 1 ? current.slice(0, -1) : '0';
}

function calculate() {
  try {
    const expression = display.innerText.replace(/×/g, '*').replace(/÷/g, '/');
    display.innerText = eval(expression);
  } catch {
    display.innerText = 'Error';
  }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  const key = e.key;
  if ('0123456789.+-*/()'.includes(key)) {
    appendValue(key);
  } else if (key === 'Enter') {
    e.preventDefault();
    calculate();
  } else if (key === 'Backspace') {
    cancelLast();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});
