document.getElementById('theme-toggle').addEventListener('click', function() {
  document.body.classList.toggle('dark-mode');
});

document.getElementById('generate-btn').addEventListener('click', function() {
  const container = document.getElementById('lotto-numbers');
  container.innerHTML = ''; 

  const numbers = [];
  while (numbers.length < 6) {
    const num = Math.floor(Math.random() * 45) + 1;
    if (!numbers.includes(num)) {
      numbers.push(num);
    }
  }

  numbers.sort((a, b) => a - b);

  numbers.forEach((num, index) => {
    setTimeout(() => {
      const ball = document.createElement('div');
      ball.className = 'ball ' + getColorClass(num);
      ball.textContent = num;
      container.appendChild(ball);
      
      ball.style.transform = 'scale(0)';
      setTimeout(() => {
        ball.style.transform = 'scale(1)';
      }, 50);
    }, index * 200);
  });
});

function getColorClass(num) {
  if (num <= 10) return 'color-1';
  if (num <= 20) return 'color-2';
  if (num <= 30) return 'color-3';
  if (num <= 40) return 'color-4';
  return 'color-5';
}
