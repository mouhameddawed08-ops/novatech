// =====================================
// NOVATECH - إدارة المتجر والمنتجات
// =====================================

// Supabase connection
const supabaseClient = window.supabase.createClient(
  "https://eahttfmxqzwdaxmhcqpx.supabase.co",
  "sb_publishable_60K4hhmDpgENu_iEa0tQyA_XlxLWKfQ"
);
const defaultProducts = [
    {
        id: "watch-1",
        name: "ساعة ذكية رياضية",
        price: 65,
        category: "watch",
        image: "1.webp",
        description: "ساعة ذكية لمتابعة النشاط اليومي."
    },
    {
        id: "audio-1",
        name: "سماعات لاسلكية Pro",
        price: 45,
        category: "audio",
        image: "2.jpg",
        description: "سماعات لاسلكية بجودة صوت ممتازة."
    },
    {
        id: "bag-1",
        name: "حقيبة ظهر عملية",
        price: 55,
        category: "accessories",
        image: "3.jpg",
        description: "حقيبة عملية للاستخدام اليومي."
    }
];

function readStorage(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

let products = readStorage("novatech-products", defaultProducts);
let cart = readStorage("novatech-shopping-cart", []);

if (!Array.isArray(products)) products = defaultProducts;
if (!Array.isArray(cart)) cart = [];

function saveProducts() {
    localStorage.setItem("novatech-products", JSON.stringify(products));
}

function saveCart() {
    localStorage.setItem("novatech-shopping-cart", JSON.stringify(cart));
}

// =====================================
// عناصر الصفحة
// =====================================

const productsGrid = document.getElementById("products-grid");
const productSearch = document.getElementById("product-search");
const categoryButtons = document.querySelectorAll(".category-btn");
const noProducts = document.getElementById("no-products");

const cartModal = document.getElementById("cart-modal");
const adminModal = document.getElementById("admin-modal");
const orderModal = document.getElementById("order-modal");

let currentCategory = "all";

// =====================================
// أدوات مساعدة
// =====================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatPrice(price) {
    return Number(price).toFixed(2);
}

function getCategoryName(category) {
    const names = {
        watch: "الساعات",
        audio: "السماعات",
        accessories: "الإكسسوارات"
    };

    return names[category] || "منتجات أخرى";
}

// =====================================
// عرض المنتجات والبحث والتصنيفات
// =====================================

function renderProducts() {
    const searchText = productSearch.value.trim().toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            (product.description || "").toLowerCase().includes(searchText);

        const matchesCategory =
            currentCategory === "all" ||
            product.category === currentCategory;

        return matchesSearch && matchesCategory;
    });

    productsGrid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
            <img
                src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
                onerror="this.style.display='none'"
            >

            <div class="product-info">
                <h3>${escapeHTML(product.name)}</h3>
                <p>${escapeHTML(product.description)}</p>

                <span class="product-price">
                    ${formatPrice(product.price)} د.ت
                </span>

                <button
                    class="main-button add-to-cart-btn"
                    data-id="${escapeHTML(product.id)}"
                >
                    أضف إلى السلة
                </button>
            </div>
        </article>
    `).join("");

    noProducts.hidden = filteredProducts.length !== 0;
}

productSearch.addEventListener("input", renderProducts);

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        currentCategory = button.dataset.category;

        renderProducts();
    });
});

// =====================================
// السلة
// =====================================

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").textContent = count;
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    updateCartCount();
}

function renderCart() {
    const cartItems = document.getElementById("cart-items");

    // حذف العناصر التي لم تعد موجودة في المنتجات
    cart = cart.filter(item => products.some(product => product.id === item.id));

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">السلة فارغة حالياً.</p>';
    } else {
        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "cart-item";

            row.innerHTML = `
                <div class="cart-item-info">
                    <strong>${escapeHTML(item.name)}</strong><br>
                    <small>${formatPrice(item.price)} د.ت</small>
                </div>

                <div class="quantity-controls">
                    <button data-action="increase" data-id="${escapeHTML(item.id)}">+</button>
                    <span>${item.quantity}</span>
                    <button data-action="decrease" data-id="${escapeHTML(item.id)}">−</button>
                </div>

                <button class="remove-item" data-action="remove" data-id="${escapeHTML(item.id)}">
                    حذف
                </button>
            `;

            cartItems.appendChild(row);
        });
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("cart-total").textContent = formatPrice(total);

    saveCart();
    updateCartCount();
}

productsGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart-btn");

    if (!button) return;

    addToCart(button.dataset.id);
});

document.getElementById("cart-items").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const item = cart.find(item => item.id === button.dataset.id);

    if (!item) return;

    const action = button.dataset.action;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem.id !== item.id);
        }
    }

    if (action === "remove") {
        cart = cart.filter(cartItem => cartItem.id !== item.id);
    }

    renderCart();
});

// =====================================
// فتح وإغلاق النوافذ
// =====================================

function openModal(modal) {
    modal.classList.add("show");
}

function closeModal(modal) {
    modal.classList.remove("show");
}
document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("admin-email").value;
    const password = document.getElementById("admin-password").value;
    const message = document.getElementById("admin-login-message");

    message.textContent = "جارٍ تسجيل الدخول...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        message.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
        return;
    }

    const { data: isAdmin, error: adminError } =
        await supabaseClient.rpc("is_admin");

    if (adminError || !isAdmin) {
        await supabaseClient.auth.signOut();
        message.textContent = "هذا الحساب ليس لديه صلاحية المشرف.";
        return;
    }

    message.textContent = "تم تسجيل الدخول بنجاح.";

    document.getElementById("admin-login-modal").classList.remove("show");

    renderAdminProducts();
    openModal(adminModal);
});
document.getElementById("cart-open").addEventListener("click", () => {
    renderCart();
    openModal(cartModal);
});

document.getElementById("admin-open").addEventListener("click", async () => {
    const { data: { session } } = await supabaseClient.auth.getSession();

    if (!session) {
        openModal(document.getElementById("admin-login-modal"));
        return;
    }

    const { data: isAdmin, error } = await supabaseClient.rpc("is_admin");

    if (error || !isAdmin) {
        alert("ليس لديك صلاحية المشرف");
        return;
    }

    renderAdminProducts();
    openModal(adminModal);
});
});

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
        const modal = document.getElementById(button.dataset.close);
        closeModal(modal);
    });
});

[cartModal, adminModal, orderModal].forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal(modal);
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        [cartModal, adminModal, orderModal].forEach(closeModal);
    }
});

// =====================================
// إتمام الطلب
// =====================================

document.getElementById("cart-checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("السلة فارغة. أضف منتجاً أولاً.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const details = cart.map(item =>
        `${item.name} - الكمية: ${item.quantity} - السعر: ${formatPrice(item.price)} د.ت`
    ).join("\n");

    document.getElementById("selected-product").value =
        cart.map(item => item.name).join(", ");

    document.getElementById("cart-details").value = details;

    document.getElementById("cart-total-input").value =
        `${formatPrice(total)} د.ت`;

    closeModal(cartModal);
    openModal(orderModal);
});

// =====================================
// إدارة المنتجات
// =====================================

const productForm = document.getElementById("product-form");
const editProductId = document.getElementById("edit-product-id");
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productCategory = document.getElementById("product-category");
const productImage = document.getElementById("product-image");
const productDescription = document.getElementById("product-description");

function resetProductForm() {
    productForm.reset();
    editProductId.value = "";

    document.getElementById("save-product").textContent = "إضافة المنتج";
    document.getElementById("cancel-edit").hidden = true;
}

document.getElementById("cancel-edit").addEventListener("click", resetProductForm);

productForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = productName.value.trim();
    const price = Number(productPrice.value);
    const category = productCategory.value;
    const image = productImage.value.trim();
    const description = productDescription.value.trim();

    if (!name || !image || !Number.isFinite(price) || price <= 0) {
        alert("يرجى إدخال بيانات صحيحة للمنتج.");
        return;
    }

    const id = editProductId.value;

    if (id) {
        const product = products.find(item => item.id === id);

        if (!product) return;

        product.name = name;
        product.price = price;
        product.category = category;
        product.image = image;
        product.description = description;

        // تحديث بيانات المنتج داخل السلة أيضاً
        cart.forEach(item => {
            if (item.id === id) {
                item.name = name;
                item.price = price;
            }
        });

        alert("تم تعديل المنتج بنجاح.");
    } else {
        products.push({
            id: "product-" + Date.now() + "-" + Math.random().toString(16).slice(2),
            name,
            price,
            category,
            image,
            description
        });

        alert("تمت إضافة المنتج بنجاح.");
    }

    saveProducts();
    saveCart();
    resetProductForm();
    renderProducts();
    renderAdminProducts();
    renderCart();
});

function renderAdminProducts() {
    const list = document.getElementById("admin-products-list");

    if (products.length === 0) {
        list.innerHTML = '<p class="empty-cart">لا توجد منتجات حالياً.</p>';
        return;
    }

    list.innerHTML = products.map(product => `
        <div class="admin-product-row">
            <img src="${escapeHTML(product.image)}" alt=""
                 onerror="this.style.display='none'">

            <div class="admin-product-info">
                <strong>${escapeHTML(product.name)}</strong><br>
                <small>
                    ${formatPrice(product.price)} د.ت -
                    ${getCategoryName(product.category)}
                </small>
            </div>

            <div class="admin-actions">
                <button class="edit-button" data-edit="${escapeHTML(product.id)}">
                    تعديل
                </button>

                <button class="delete-button" data-delete="${escapeHTML(product.id)}">
                    حذف
                </button>
            </div>
        </div>
    `).join("");
}

document.getElementById("admin-products-list").addEventListener("click", event => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) {
        const product = products.find(item => item.id === editButton.dataset.edit);

        if (!product) return;

        editProductId.value = product.id;
        productName.value = product.name;
        productPrice.value = product.price;
        productCategory.value = product.category;
        productImage.value = product.image;
        productDescription.value = product.description || "";

        document.getElementById("save-product").textContent = "حفظ التعديلات";
        document.getElementById("cancel-edit").hidden = false;

        productForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (deleteButton) {
        const id = deleteButton.dataset.delete;
        const product = products.find(item => item.id === id);

        if (!product) return;

        const confirmed = confirm(`هل تريد حذف المنتج "${product.name}"؟`);

        if (!confirmed) return;

        products = products.filter(item => item.id !== id);
        cart = cart.filter(item => item.id !== id);

        saveProducts();
        saveCart();
        resetProductForm();
        renderProducts();
        renderAdminProducts();
        renderCart();
    }
});

// =====================================
// تشغيل المتجر عند فتح الصفحة
// =====================================

renderProducts();
renderCart();
renderAdminProducts();