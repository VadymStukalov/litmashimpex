const swiper = new Swiper(".swiper", {
  slidesPerView: 1.5,
  spaceBetween: 50,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    620: {
      slidesPerView: 2.5,
    },
  },
  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },
});

// console.log("init Swiper 1");
$(function () {});

// Add class Swiper to benefits section

const benefitsList = document.querySelector(".benefits__list");
const benefitsItems = document.querySelectorAll(".benefits__list-item");

function addClassBaseOnResize() {
  const screenWidth = window.innerWidth;
  const sliderWrapper = document.createElement("div");

  if (screenWidth <= 920 && benefitsList) {
    benefitsList.classList.add("benefits-swiper");
    // создаем обертку

    sliderWrapper.classList.add("swiper-wrapper");
    // добавляем обертку в список
    benefitsList.appendChild(sliderWrapper);
    benefitsItems.forEach((element) => {
      console.log(element);
      const swiperSlide = document.createElement("div");
      swiperSlide.classList.add("swiper-slide");
      swiperSlide.appendChild(element);
      // element.classList.add("swiper-slide");
      sliderWrapper.appendChild(swiperSlide);
      // here was swiper
    });
  } else if (benefitsList) {
    benefitsList.classList.remove("benefits-swiper");
    sliderWrapper.classList.remove("swiper-wrapper");
  }

  // console.log(screenWidth);
  // console.log("init classes");
}

// addClassBaseOnResize();

window.addEventListener("DOMContentLoaded", addClassBaseOnResize());
// window.addEventListener("resize", addClassBaseOnResize);

const benefitsSwiper = new Swiper(".benefits-swiper", {
  slidesPerView: 1.5,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    520: {
      slidesPerView: 1.5,
    },
    600: {
      slidesPerView: 2.5,
    },

    920: {
      navigation: false,
    },
  },
  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },
});
console.log("Swiper initialized");
// benefitsSwiper.on("slideChange", function () {
//   benefitsSwiper.pagination.update();
// });

// console.log("init Swiper 2");

// drop-down menu

const menuBtn = document.querySelector(".header-menu__btn");
const menu = document.querySelector(".menu");
const closeBtn = document.querySelector(".close-btn");

const catDownMenuBtn = document.querySelector(".cat-down-img");
const productList = document.querySelector(".products-list");
const menuLinks = document.querySelectorAll(".menu__list-link");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
});

catDownMenuBtn.addEventListener("click", function () {
  productList.classList.toggle("products-list--open");
  // console.log("hi");

  const isOpen = productList.classList.contains("products-list--open");
  if (isOpen) {
    catDownMenuBtn.style.transform = "rotate(180deg)";
    catDownMenuBtn.style.padding = "5px 0 0 0";
  } else {
    catDownMenuBtn.style.transform = "rotate(0deg)";
    catDownMenuBtn.style.padding = "0 0 3px 0";
  }
});

// Submenu resins

const submenuResins = document.querySelector(".cat-down-img-submenu");

submenuResins.addEventListener("click", function () {
  // console.log("hi");
  const productsListResin = document.querySelector(".products-list__resin");
  productsListResin.classList.toggle("products-list--open");
  const isOpen = productsListResin.classList.contains("products-list--open");
  if (isOpen) {
    submenuResins.style.transform = "rotate(180deg)";
    submenuResins.style.padding = "2px 0 0 0";
  } else {
    submenuResins.style.transform = "rotate(0deg)";
    submenuResins.style.padding = "0 0 1px 0";
  }
});
//

closeBtn.addEventListener("click", function () {
  menu.classList.remove("open");
});

// Button to top

window.addEventListener("scroll", function () {
  const scrollTopButton = document.querySelector(".back-top-btn");
  if (window.pageYOffset > 200) {
    scrollTopButton.classList.add("show");
  } else {
    scrollTopButton.classList.remove("show");
  }
});

document.querySelector(".back-top-btn").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// lang switcher

const langLink = document.querySelectorAll(".lang-link");

const switcher = document.querySelector(".switcher");

function switchLanguage(event) {
  event.preventDefault();

  const langCode = this.getAttribute("data-lang");
  const ruPattern = /\/ru\//;
  const uaPattern = /\/ru\//;

  let currentUrl = window.location.href;

  if (langCode === "ru") {
    switcher.classList.add("switched");
    if (ruPattern.test(currentUrl)) {
      // console.log("its already there");
    } else {
      const urlParts = currentUrl.split("/");
      // console.log(urlParts);
      urlParts.splice(3, 0, "ru");
      // console.log(urlParts);
      currentUrl = urlParts.join("/");
      // console.log(currentUrl);

      setTimeout(() => {
        window.location.href = currentUrl;
      }, 500);
    }
  }

  if (langCode === "ua") {
    switcher.classList.remove("switched");
    if (ruPattern.test(currentUrl)) {
      currentUrl = currentUrl.replace(ruPattern, "/");
    }

    setTimeout(() => {
      window.location.href = currentUrl;
    }, 500);
  }
}

langLink.forEach((link) => {
  link.addEventListener("click", switchLanguage);
});

// footer copy year

const footerDate = document.querySelector(".footer__copy-year");

footerDate.innerHTML = new Date().getFullYear();

// calculator

// ===================================
// GPC CALCULATOR
// ===================================

(() => {
  const form = document.querySelector("#gpc-calculator");

  if (!form) return;

  const result = document.querySelector("#result");
  const perTon = document.querySelector("#per-ton");

  // Определение языка страницы

  const isRu = document.documentElement.lang === "ru";

  // Локализация сообщений

  const messages = {
    error: isRu ? "Проверьте параметры" : "Перевірте параметри",

    perTon: isRu ? " кг на тонну металла" : " кг на тонну металу",
  };

  // Форматирование чисел

  const formatter = new Intl.NumberFormat(isRu ? "ru-RU" : "uk-UA", {
    maximumFractionDigits: 2,
  });

  // Расчёт расхода GPC

  function calculateGPC() {
    const data = new FormData(form);

    const mass = Number(data.get("mass"));
    const initial = Number(data.get("initial"));
    const target = Number(data.get("target"));
    const purity = Number(data.get("purity"));
    const efficiency = Number(data.get("efficiency"));

    // Проверка параметров

    if (
      !form.checkValidity() ||
      target < initial ||
      target >= (purity * efficiency) / 100
    ) {
      result.textContent = messages.error;
      perTon.textContent = "";
      return;
    }

    // Формула расчёта

    const carbonIncrease = (target - initial) / 100;
    const carbonFraction = purity / 100;
    const recovery = efficiency / 100;

    const requiredGPC = (mass * carbonIncrease) / (carbonFraction * recovery);

    // Вывод результата

    result.textContent = formatter.format(requiredGPC) + " кг";

    perTon.textContent =
      formatter.format((requiredGPC / mass) * 1000) + messages.perTon;
  }

  // Пересчёт при изменении параметров

  form.addEventListener("input", calculateGPC);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  // Первоначальный расчёт

  calculateGPC();
})();
