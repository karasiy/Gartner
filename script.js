// Имитация базы данных товаров интернет-магазина
const productsData = [
  {
    id: 1,
    category: "welding",
    name: "Инвертор Gärtner ИСА-250",
    price: 18900,
    meta: "Сварочный ток до 250А • ПВ 80% • Работа от 160В",
    img: "image/svarka.png",
  },
  {
    id: 2,
    category: "welding",
    name: "Полуавтомат Gärtner MIG-200",
    price: 29500,
    meta: "Сварка с газом/без газа • Катушка до 5кг • Дисплей",
    img: "image/poluavto.png",
  },
  {
    id: 3,
    category: "saws",
    name: "Бензопила Gärtner Pro-S 52cc",
    price: 22400,
    meta: "Мощность 3.4 л.с. • Шина 45 см • Легкий старт",
    img: "image/benzopila.png",
  },
  {
    id: 4,
    category: "saws",
    name: "Триммер бензиновый Gärtner GT-52",
    price: 14200,
    meta: "Штанга прямая • Нож + Леска • Ранцевый ремень",
    img: "image/trimer.png",
  },
  {
    id: 5,
    category: "saws",
    name: "Аккумуляторный шуруповерт 21V",
    price: 11200,
    meta: "Крутящий момент 65 Нм • 2 АКБ • Бесщеточный",
    img: "image/bolgarka.png",
  },
];

let cart = [];

// Рендеринг карточек на страницу
function renderProducts(products) {
  const container = document.getElementById("products-container");
  container.innerHTML = products
    .map(
      (p) => `
        <div class="product-card">
            <div class="product-img">${p.img}</div>
            <div class="product-info">
                <div class="product-title">${p.name}</div>
                <div class="product-meta">${p.meta}</div>
                <div class="product-footer">
                    <div class="product-price">${p.price.toLocaleString()} ₽</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${p.id})">В корзину</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// Механика фильтрации по категориям
function filterCategory(categoryName) {
  // Меняем активный класс на кнопках
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  const activeTab = document.getElementById(
    `tab-${categoryName === "all" ? "all" : categoryName}`,
  );
  if (activeTab) activeTab.classList.add("active");

  // Фильтруем массив
  if (categoryName === "all") {
    renderProducts(productsData);
  } else {
    const filtered = productsData.filter((p) => p.category === categoryName);
    renderProducts(filtered);
  }
}

// Механика полноценной корзины
function addToCart(productId) {
  const product = productsData.find((p) => p.id === productId);
  cart.push(product);
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1); // Удаление по индексу
  updateCartUI();
}

function updateCartUI() {
  document.getElementById("cart-idx").innerText = cart.length;
  const itemsContainer = document.getElementById("cartItems");

  if (cart.length === 0) {
    itemsContainer.innerHTML =
      '<p style="color: #94a3b8; text-align: center; margin-top: 20px;">Корзина пока пуста</p>';
  } else {
    itemsContainer.innerHTML = cart
      .map(
        (item, index) => `
            <div class="cart-item">
                <div>
                    <div><strong>${item.name}</strong></div>
                    <div style="font-size:13px; color:#64748b">${item.price.toLocaleString()} ₽</div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Удалить</button>
            </div>
        `,
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cartTotal").innerText =
    total.toLocaleString() + " ₽";
}

function toggleCart() {
  const modal = document.getElementById("cartModal");
  modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

function checkout() {
  if (cart.length === 0) {
    alert("Добавьте хотя бы один товар в корзину");
    return;
  }
  alert("Заказ сформирован! Мы зарезервировали инструмент.");
  toggleCart();
}

// Механика обработки формы лидов
function handleFormSubmit(event) {
  event.preventDefault();
  alert(
    "Спасибо! Заявка принята. Наш менеджер уже проверяет наличие оборудования на складе и свяжется с вами.",
  );
  event.target.reset();
}

// Первичный запуск при загрузке страницы
window.onload = function () {
  renderProducts(productsData);
};

function renderProducts(products) {
  const container = document.getElementById("products-container");
  container.innerHTML = products
    .map(
      (p) => `
        <div class="product-card">
            <div class="product-img">
                <!-- Вместо смайлика вставляем тег картинки -->
                <img src="${p.img}" alt="${p.name}">
            </div>
            <div class="product-info">
                <div class="product-title">${p.name}</div>
                <div class="product-meta">${p.meta}</div>
                <div class="product-footer">
                    <div class="product-price">${p.price.toLocaleString()} ₽</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${p.id})">В корзину</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}
