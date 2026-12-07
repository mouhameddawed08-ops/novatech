const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const emailInput = document.getElementById('user-email');
const submitBtn = document.getElementById('submit-email');
const closeBtn = document.getElementById('close-modal');

// 1. تفعيل زر Get Started
document.getElementById('start-btn').addEventListener('click', () => {
  modalTitle.textContent = 'ابدأ رحلتك مع NovaTech 🚀';
  modalDesc.textContent = 'أدخل بريدك الإلكتروني وسنرسل لك دعوة الوصول المبكر.';
  emailInput.style.display = 'block';
  submitBtn.style.display = 'inline-block';
  modal.style.display = 'flex';
});

// 2. تفعيل رابط About في القائمة العلوية
document.getElementById('about-link').addEventListener('click', (e) => {
  e.preventDefault();
  modalTitle.textContent = 'عن شركة NovaTech';
  modalDesc.textContent = 'نحن شركة تقنية ناشئة متخصصة في بناء الحلول السحابية وأدوات الذكاء الاصطناعي لتسريع نمو الأعمال الحديثة.';
  emailInput.style.display = 'none';
  submitBtn.style.display = 'none';
  modal.style.display = 'flex';
});

// 3. تفعيل الضغط على البطاقات الثلاث
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.querySelector('h3').textContent;
    const extraInfo = card.getAttribute('data-info');
    modalTitle.textContent = title;
    modalDesc.textContent = extraInfo;
    emailInput.style.display = 'none';
    submitBtn.style.display = 'none';
    modal.style.display = 'flex';
  });
});

// 4. إرسال البريد الإلكتروني داخل النافذة
submitBtn.addEventListener('click', () => {
  if (emailInput.value.includes('@')) {
    modalTitle.textContent = 'تم التسجيل بنجاح! ✓';
    modalDesc.textContent = `شكراً لك! سنتواصل معك قريباً على: ${emailInput.value}`;
    emailInput.style.display = 'none';
    submitBtn.style.display = 'none';
    emailInput.value = '';
  } else {
    alert('يرجى إدخال بريد إلكتروني صحيح.');
  }
});

// 5. إغلاق النافذة المنبثقة
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});