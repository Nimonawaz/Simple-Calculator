
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');
const clearBtn = document.getElementById('clear');

buttons.forEach(button => {
  if (button.id !== 'clear') {
    button.addEventListener('click', () => {
      const value = button.textContent;

      if (value === '=') {
        try {
          display.value = eval(display.value);
        } catch {
          display.value = 'Error';
        }
      } else {
        display.value += value;
      }
    });
  }
});

clearBtn.addEventListener('click', () => {
  display.value = '';
});
