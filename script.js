const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const contactForm = document.getElementById('contact-form');
const productInput = document.getElementById('selected-product');
const closeBtn = document.getElementById('close-modal');

// 1. تفعيل أزرار "اطلب الآن" في بطاقات المنتجات
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const productInfo = card.getAttribute('data-product');
    modalTitle.textContent = 'طلب منتج جديد 🛒';
    modalDesc.textContent = productInfo;
    productInput.value = productInfo;
    contactForm.style.display = 'block';
    modal.style.display = 'flex';
  });
});

// 2. تفعيل رابط "عن المتجر"
document.getElementById('about-link').addEventListener('click', (e) => {
  e.preventDefault();
  modalTitle.textContent = 'عن متجر NovaStore';
  modalDesc.textContent = 'نوفر لك أفضل المنتجات المختارة بعناية مع خدمة التوصيل السريع لكافة ولايات الجمهورية التونسية والدفع عند الاستلام.';
  contactForm.style.display = 'none';
  modal.style.display = 'flex';
});

// 3. إغلاق النافذة المنبثقة
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});