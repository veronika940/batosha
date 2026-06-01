const products = [
  // Хлеб
  {
    category: "bread",
    name: "Хлеб ржано-пшеничный'Проросшие зерна в сиропе'",
    desc: "Состав: Мука ржаная ,мука в/с / 1 с. вода питьевая, дрожжи прессованые, соль поваренная, проросшие ржаные зерна в сиропе, закваска",
    img: "ржано-пшеничный.webp",
  },
  {
    category: "bread",
    name: "Хлеб многозерновой 'Пуравита Мульт'",
    desc: "Состав: мука пшеничная 1 сорта х/п, вода питьевая очищенная, ржаные хлопья, подсолнечник, лен, кунжут, ржаной ферментированный солод, закваска натуральная, соль, клейковина пшеничная, клетчатка яблочная, тмин молотый, сахар, дрожжи х/п",
    img: "многозерновой.webp",
  },
  {
    category: "bread",
    name: "Хлеб cельский бездрожжевой",
    desc: "Состав: Мука пшеничная хлебопекарная высшего сорта, мука ржаная обдирная, высушенная закваска пшеничная ржаная, аскорбиновая кислота, ферменты,, вода питьевая, маргарин",
    img: "бездрожжевой.webp",
  },
  {
    category: "bread",
    name: "Хлеб пражский",
    desc: "Состав: Мука пшеничная 1 сорт. мука ржаная , вода питьевая очищенная, дрожжи хп прессованные. соль поваренная",
    img: "пражский.webp",
  },
  {
    category: "bread",
    name: "Хлеб Бородино",
    desc: "Состав: Мука ржаная обдирная, мука пшеничная 1 сорта хп, вода питьевая очищенная, смесь для производства заварного хлеба Бородино, соль поваренная, дрожжи",
    img: "бородино.webp",
  },
  {
    category: "bread",
    name: "Хлеб Ржано-пшеничный 650г",
    desc: "Состав: Мука ржаная обдирная, мука пшеничная 1 и 2 сорта хп, вода питьевая очищенная, дрожжи хп, соль поваренная",
    img: "ржано-пшеничный 650г.webp",
  },
  {
    category: "bread",
    name: "Лаваш вс",
    desc: "Состав: Мука пшеничная вс, вода питьевая очищенная, соль поваренная, дрожжи хп",
    img: "лаваш.webp",
  },
  {
    category: "bread",
    name: "Хлеб Пшеничный 2 сорт 250г",
    desc: "Состав: мука пшенич. хлебопекар. второго сорта, водапит. очищ., дрожжи хлебопекарные, соль поваренная",
    img: "пшеничный 2 сорт.webp",
  },
  // Батоны
  {
    category: "baton",
    name: "Батон Особый",
    desc: "В фирменных магазинах 'Батоша' по ул. Главно-Продольная, 41(круглосуточно) и Днепростроя, 71 (пос. Свободный, с 8:00 ДО 22:00)",
    img: "особый.webp",
  },
  {
    category: "baton",
    name: "Батон Чайный подовый",
    desc: "Состав: Мука пшеничная вс хп, мука ржаная обдирная, вода питьевая очищенная, изюм, дрожжи хп, соль поваренная пищевая, солод пшеничный, клейковина пшеничная, сыворотка сухая молочная, закваска ржаная, кориандр",
    img: "чайный подовый.webp",
  },
  {
    category: "baton",
    name: "Батон Турецкий",
    desc: "Состав: Мука пшеничная вс хп, вода питьевая очищенная, дрожжи хп, соль поваренная пищевая",
    img: "турецкий батон.webp",
  },
  {
    category: "baton",
    name: "Батон Молочный",
    desc: "Состав: Мука пшеничная вс, вода питьевая очищенная, сахар, маргарин столовый, молоко сухое цельное, соль поваренная, дрожжи хп",
    img: "молочный.webp",
  },
  // Сдоба
  {
    category: "sdoba",
    name: "Булочка сдобная «Улитка»",
    desc: "Состав: Мука пшеничная хлебопекарная высшего сорта, вода питьевая очищенная, глазурь кондитерская, сахар-песок, глюкозный сироп, вода, обезжиренное сгущенное молоко. Начинка фруктово-ягодная, со вкусом клубники, малины, лимона, абрикоса, чернослива, кураги. Соль поваренная пищевая, ароматизатор «сливки-молоко», регулятор кислотности-лимонная кислота. Яйца куриные, молоко сухое цельное, дрожжи хлебопекарные.",
    img: "улитка.webp",
  },
  {
    category: "sdoba",
    name: "Булочка с лимоном",
    desc: "Состав: Мука пшеничная 1 сорта хп, вода питьевая очищенная, соль поваренная, дрожжи хп.",
    img: "лимонная.webp",
  },
  {
    category: "sdoba",
    name: "Булочка с Повидлом",
    desc: "Состав: Мука пшеничная хлебопекарная высшего сорта, вода питьевая очищенная, сахар- песок, маргарин столовый, соль поваренная пищевая, ароматизатор «сливки-молоко», регулятор кислотности-лимонная кислота. Яйца куриные, дрожжи хлебопекарные, повидло со вкусом яблока",
    img: "с повидлом.webp",
  },
  {
    category: "sdoba",
    name: "Симит",
    desc: "Состав: Мука пшеничная вс, вода питьевая очищенная, дрожжи хп, сахар, кунжут для отделки",
    img: "симит.jpeg",
  },
  {
    category: "sdoba",
    name: "Мини пирог «Творожный»",
    desc: "Состав: Мука пшеничная хлебопекарная высшего сорта, вода питьевая очищенная, соль поваренная, ароматизатор «сливки-молоко», регулятор кислотности-лимонная кислота, сахар-песок, яйцо куриное, молоко сухое цельное, дрожжи хлебопекарные, соль поваренная, ванилин. Начинка со вкусом творога.",
    img: "творожный.webp",
  },
  // Торты
  {
    category: "cake",
    name: "Торт Кармен",
    desc: "Состав: мука пшеничная вс, сахар-песок, крахмал картофельный, меланж, ванилин, разрыхлитель, фундук, сливки на основе растительных жиров, чернослив, грецкий орех, молоко сгущеное.",
    img: "кармен.webp",
  },
  {
    category: "cake",
    name: "Торт Птичье молоко",
    desc: "Состав: мука, какао, яйцо, молоко, сахар.",
    img: "птичье молоко.webp",
  },
  {
    category: "cake",
    name: "Торт Для мужчин!",
    desc: "Состав: Мука вс, Яйца, масло раст, вода, сливки, какао, шоколадные сливки, физалис, вишня, орех миндаль.",
    img: "для мужчин.jpg",
  },
];

let currentCategory = "all";

// Рендер каталога
function renderCatalog() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  let filtered = products;
  if (currentCategory !== "all") {
    filtered = products.filter((p) => p.category === currentCategory);
  }

  grid.innerHTML = filtered
    .map(
      (product) => `
        <div class="product-card">
            <img src="images/${product.img}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'">
            <h4>${product.name}</h4>
            <div class="product-desc">${product.desc}</div>
        </div>
    `,
    )
    .join("");
}

// Табы каталога
function initTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentCategory = tab.dataset.category;
      renderCatalog();
    });
  });
}

// Модальное окно торта
const modal = document.getElementById("cake-modal");
const modalClose = document.querySelector(".modal-close");
const cakeForm = document.getElementById("cake-form");

function openCakeModal() {
  if (modal) modal.style.display = "flex";
}

if (modalClose) {
  modalClose.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// Уведомление
const notification = document.getElementById("notification");
function showNotification(message = "Заявка отправлена! Мы свяжемся с вами.") {
  if (!notification) return;
  notification.textContent = message;
  notification.style.display = "block";
  setTimeout(() => {
    notification.style.display = "none";
  }, 3000);
}

// Обработка формы торта
if (cakeForm) {
  cakeForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const cakeName = document.getElementById("cake-name").value.trim();
    const cakePhone = document.getElementById("cake-phone").value.trim();

    if (cakeName.length < 2) {
      showNotification("Введите имя не короче 2 символов");
      return;
    }

    if (!/^[А-Яа-яЁёA-Za-z\s-]+$/.test(cakeName)) {
      showNotification("Имя может содержать только буквы");
      return;
    }

    if (cakePhone.replace(/\D/g, "").length < 10) {
      showNotification("Введите корректный номер телефона");
      return;
    }

    modal.style.display = "none";
    cakeForm.reset();
    showNotification("Заявка на торт отправлена! Мы перезвоним.");
  });
}

// Обработка формы опта
const wholesaleForm = document.getElementById("wholesale-form");

if (wholesaleForm) {
  wholesaleForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("wholesale-name").value.trim();
    const email = document.getElementById("wholesale-email").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();

    if (name.length < 2) {
      showNotification("Введите имя не короче 2 символов");
      return;
    }

    if (!/^[А-Яа-яЁёA-Za-z\s-]+$/.test(name)) {
      showNotification("Имя может содержать только буквы");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      showNotification("Введите корректную почту");
      return;
    }

    const digitsOnly = phone.replace(/\D/g, "");

    if (digitsOnly.length < 10) {
      showNotification("Введите корректный номер телефона");
      return;
    }

    wholesaleForm.reset();
    showNotification("Заявка оптовику отправлена! Менеджер свяжется с вами.");
  });
}

// Бургер-меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
if (burger && nav) {
  burger.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// Кнопки заказа торта из акций
document.querySelectorAll(".order-cake-btn").forEach((btn) => {
  btn.addEventListener("click", openCakeModal);
});

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  initTabs();
});

const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.getElementById("carouselPrev");
const nextBtn = document.getElementById("carouselNext");

let currentSlide = 0;
const totalSlides = slides.length;

function showSlide(index) {
  // Зацикливание
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;

  // Скрываем все слайды
  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  // Показываем нужный
  slides[index].classList.add("active");
  dots[index].classList.add("active");

  currentSlide = index;
}

// События для стрелок
if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
  });
}

// События для точек
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
  });
});

// Автопрокрутка (опционально) — каждые 5 секунд
let autoSlideInterval;

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Запускаем автопрокрутку
startAutoSlide();

// Останавливаем при наведении на карусель
const carouselContainer = document.querySelector(".carousel-container");
if (carouselContainer) {
  carouselContainer.addEventListener("mouseenter", stopAutoSlide);
  carouselContainer.addEventListener("mouseleave", startAutoSlide);
}
