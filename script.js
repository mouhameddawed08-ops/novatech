const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const contactForm = document.getElementById('contact-form');
const closeBtn = document.getElementById('close-modal');

// 1. تفعيل زر Get Started
document.getElementById('start-btn').addEventListener('click', () => {
  modalTitle.textContent = 'ابدأ رحلتك مع NovaTech 🚀';
  modalDesc.textContent = 'أدخل بريدك الإلكتروني وسنرسل لك دعوة الوصول المبكر.';
  contactForm.style.display = 'block';
  modal.style.display = 'flex';
});

// 2. تفعيل رابط About في القائمة العلوية
document.getElementById('about-link').addEventListener('click', (e) => {
  e.preventDefault();
  modalTitle.textContent = 'عن شركة NovaTech';
  modalDesc.textContent = 'نحن شركة تقنية ناشئة متخصصة في بناء الحلول السحابية وأدوات الذكاء الاصطناعي لتسريع نمو الأعمال الحديثة.';
  contactForm.style.display = 'none';
  modal.style.display = 'flex';
});

// 3. تفعيل الضغط على البطاقات الثلاث
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.querySelector('h3').textContent;
    const extraInfo = card.getAttribute('data-info');
    modalTitle.textContent = title;
    modalDesc.textContent = extraInfo;
    contactForm.style.display = 'none';
    modal.style.display = 'flex';
  });
});

// 4. إغلاق النافذة المنبثقة
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});