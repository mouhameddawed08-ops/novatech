const startBtn = document.querySelector('.btn');

startBtn.addEventListener('click', function() {
  alert('مرحباً بك في NovaTech! لقد قمت ببرمجة أول زر تفاعلي بنجاح 🚀');
  startBtn.textContent = 'تم الانضمام بنجاح ✓';
  startBtn.style.backgroundColor = '#22c55e';
});