// =====================================
// NOVATECH - SHOPPING CART SYSTEM
// =====================================

// ELEMENTS
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');

const contactForm = document.getElementById('contact-form');
const productInput = document.getElementById('selected-product');
const cartDetailsInput = document.getElementById('cart-details');
const cartTotalInput = document.getElementById('cart-total-input');

const closeBtn = document.getElementById('close-modal');
const aboutLink = document.getElementById('about-link');

const cartModal = document.getElementById('cart-modal');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');

const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('cart-checkout');


// =====================================
// CART STORAGE
// =====================================

const STORAGE_KEY = 'novatech-shopping-cart';

function loadCart() {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    if (!Array.isArray(savedCart)) {
      return [];
    }

    return savedCart.filter(item =>
      typeof item.name === 'string' &&
      Number.isFinite(item.price) &&
      item.price > 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );

  } catch (error) {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cart)
    );
  } catch (error) {
    console.warn('تعذر حفظ السلة في هذا المتصفح.');
  }
}


// =====================================
// PRICE FORMAT
// =====================================

function formatPrice(price) {
  return `${price.toFixed(2)} د.ت`;
}

function getTotalQuantity() {
  return cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
}

function getTotalPrice() {
  return cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}


// =====================================
// UPDATE CART
// =====================================

function updateCart() {

  cartItemsContainer.innerHTML = '';

  cartCount.textContent = getTotalQuantity();

  cartTotal.textContent = formatPrice(
    getTotalPrice()
  );

  if (cart.length === 0) {

    const emptyMessage = document.createElement('div');

    emptyMessage.className = 'cart-empty';

    emptyMessage.textContent =
      'سلة المشتريات فارغة حالياً.';

    cartItemsContainer.appendChild(emptyMessage);

    return;
  }


  cart.forEach((item, index) => {

    const row = document.createElement('div');

    row.className = 'cart-item';


    // PRODUCT INFORMATION
    const info = document.createElement('div');

    info.className = 'cart-item-info';

    const name = document.createElement('strong');

    name.textContent = item.name;

    const details = document.createElement('small');

    details.textContent =
      `${formatPrice(item.price)} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`;

    info.append(name, details);


    // QUANTITY CONTROLS
    const controls = document.createElement('div');

    controls.className = 'cart-controls';


    const decreaseBtn = document.createElement('button');

    decreaseBtn.type = 'button';

    decreaseBtn.textContent = '−';

    decreaseBtn.setAttribute(
      'aria-label',
      'تقليل الكمية'
    );

    decreaseBtn.dataset.action = 'decrease';

    decreaseBtn.dataset.index = index;


    const quantity = document.createElement('span');

    quantity.textContent = item.quantity;


    const increaseBtn = document.createElement('button');

    increaseBtn.type = 'button';

    increaseBtn.textContent = '+';

    increaseBtn.setAttribute(
      'aria-label',
      'زيادة الكمية'
    );

    increaseBtn.dataset.action = 'increase';

    increaseBtn.dataset.index = index;


    const removeBtn = document.createElement('button');

    removeBtn.type = 'button';

    removeBtn.textContent = '✕';

    removeBtn.className = 'remove-item';

    removeBtn.setAttribute(
      'aria-label',
      'حذف المنتج'
    );

    removeBtn.dataset.action = 'remove';

    removeBtn.dataset.index = index;


    controls.append(
      decreaseBtn,
      quantity,
      increaseBtn,
      removeBtn
    );

    row.append(info, controls);

    cartItemsContainer.appendChild(row);

  });

}


// =====================================
// ADD PRODUCTS TO CART
// =====================================

document.querySelectorAll('.add-to-cart-btn').forEach(button => {

  button.addEventListener('click', () => {

    const card = button.closest('.card');

    if (!card) return;

    const name = card.dataset.product;

    const price = Number(card.dataset.price);


    if (
      !name ||
      !Number.isFinite(price) ||
      price <= 0
    ) {

      alert('تعذر إضافة هذا المنتج. تحقق من بيانات المنتج.');

      return;
    }


    const existingItem = cart.find(
      item => item.name === name
    );


    if (existingItem) {

      existingItem.quantity++;

    } else {

      cart.push({
        name: name,
        price: price,
        quantity: 1
      });

    }


    saveCart();

    updateCart();


    // BUTTON FEEDBACK
    const originalText = button.textContent;

    button.textContent = '✓ تمت الإضافة';

    button.disabled = true;

    setTimeout(() => {

      button.textContent = originalText;

      button.disabled = false;

    }, 1000);

  });

});


// =====================================
// CHANGE QUANTITY AND REMOVE PRODUCTS
// =====================================

cartItemsContainer.addEventListener('click', event => {

  const button = event.target.closest(
    'button[data-action]'
  );

  if (!button) return;


  const index = Number(button.dataset.index);

  const action = button.dataset.action;


  if (
    !Number.isInteger(index) ||
    !cart[index]
  ) {
    return;
  }


  if (action === 'increase') {

    cart[index].quantity++;

  }


  if (action === 'decrease') {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {

      cart.splice(index, 1);

    }

  }


  if (action === 'remove') {

    cart.splice(index, 1);

  }


  saveCart();

  updateCart();

});


// =====================================
// OPEN AND CLOSE CART
// =====================================

function openCart() {

  updateCart();

  cartModal.style.display = 'flex';

  cartModal.setAttribute(
    'aria-hidden',
    'false'
  );

}

function closeCart() {

  cartModal.style.display = 'none';

  cartModal.setAttribute(
    'aria-hidden',
    'true'
  );

}

openCartBtn.addEventListener('click', openCart);

closeCartBtn.addEventListener('click', closeCart);


// =====================================
// CHECKOUT
// =====================================

checkoutBtn.addEventListener('click', () => {

  if (cart.length === 0) {

    alert('أضف منتجاً واحداً على الأقل قبل إتمام الطلب.');

    return;
  }


  const totalPrice = getTotalPrice();


  const orderSummary = cart.map(item => {

    return (
      `${item.name} | الكمية: ${item.quantity} | سعر الوحدة: ${formatPrice(item.price)} | المجموع: ${formatPrice(item.price * item.quantity)}`
    );

  }).join('\n');


  const fullOrder =
    orderSummary +
    '\n\nالمجموع الإجمالي: ' +
    formatPrice(totalPrice);


  // SEND ORDER DETAILS TO WEB3FORMS
  productInput.value = orderSummary;

  cartDetailsInput.value = fullOrder;

  cartTotalInput.value = formatPrice(totalPrice);


  // OPEN CUSTOMER INFORMATION FORM
  modalTitle.textContent = 'إتمام طلبك 🛒';

  modalDesc.textContent =
    `عدد القطع: ${getTotalQuantity()} — المجموع: ${formatPrice(totalPrice)}`;


  contactForm.style.display = 'block';

  closeCart();

  modal.style.display = 'flex';

  modal.setAttribute(
    'aria-hidden',
    'false'
  );

});


// =====================================
// ABOUT STORE
// =====================================

aboutLink.addEventListener('click', event => {

  event.preventDefault();


  modalTitle.textContent = 'عن متجر NovaTech';

  modalDesc.textContent =
    'نوفر لك أفضل الإكسسوارات والمنتجات المختارة بعناية، بأسعار مناسبة مع خدمة التوصيل إلى كافة ولايات الجمهورية التونسية والدفع عند الاستلام.';


  contactForm.style.display = 'none';

  modal.style.display = 'flex';

  modal.setAttribute(
    'aria-hidden',
    'false'
  );

});


// =====================================
// CLOSE ORDER MODAL
// =====================================

function closeModal() {

  modal.style.display = 'none';

  modal.setAttribute(
    'aria-hidden',
    'true'
  );

}

closeBtn.addEventListener('click', closeModal);


// =====================================
// CLOSE WHEN CLICKING OUTSIDE
// =====================================

modal.addEventListener('click', event => {

  if (event.target === modal) {

    closeModal();

  }

});


cartModal.addEventListener('click', event => {

  if (event.target === cartModal) {

    closeCart();

  }

});


// =====================================
// ESCAPE KEY
// =====================================

document.addEventListener('keydown', event => {

  if (event.key === 'Escape') {

    closeModal();

    closeCart();

  }

});


// =====================================
// INITIALIZE STORE
// =====================================

updateCart();