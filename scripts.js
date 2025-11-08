const mobileMenu = document.querySelector(".mobile-nav");
const menuLinks = mobileMenu.querySelectorAll("a");

function MobileMenuOpen() {
  if (window.getComputedStyle(mobileMenu).display === "none") {
    mobileMenu.style.display = "flex";
  } else {
    mobileMenu.style.display = "none";
  }
}

// Добавляем обработчик на каждую ссылку, чтобы при клике меню закрывалось
menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.style.display = "none";
  });
});

const courses = [
  {
    title: "Begynder Grundlag",
    subtitle: "Begynderkursus",
    description:
      "Lær de fundamentale teknikker inden for akrylmaling. Perfekt til dem, der aldrig har holdt en pensel før.",
    features: ["12 videolektioner", "Farvelære", "Komposition grundlag"],
    price: "567 kr",
    priceNote: "per måned",
    top: false,
  },
  {
    title: "Avanceret Teknik",
    subtitle: "Mellemkursus",
    description:
      "Forfin dine færdigheder med avancerede teknikker inden for olie- og vandfarver.",
    features: ["12 videolektioner", "Portrætmaling", "Landskabskunst"],
    price: "899 kr",
    priceNote: "per måned",
    top: true,
  },
  {
    title: "Mesterværk Program",
    subtitle: "Avanceret kursus",
    description:
      "For erfarne kunstnere, der ønsker at skabe professionelle malerier med personlig stil.",
    features: [
      "30+ videolektioner",
      "1-til-1 vejledning",
      "Udstillingsmuligheder",
    ],
    price: "1.299 kr",
    priceNote: "per måned",
    top: false,
  },
];

function createCourseCard(course) {
  const borderStyle = course.top ? "border: 2px solid  #15859f;" : "";
  const popularTag = course.top
    ? '<span class="popular-tag">Mest populær !</span>'
    : "";

  return `
    <div class="card card-conf" style="${borderStyle}">
      <div class="card-title-content">
        <h3 class="card-title">
          ${course.title}
          ${popularTag}
        </h3>
        <p class="card-text">${course.subtitle}</p>
      </div>
      <p class="card-text">${course.description}</p>
      <div class="testimonial-course-list">
        ${course.features
          .map(
            (feature) => `
          <p class="testimonial-course">
            <img src="./assets/ok.png" /> ${feature}
          </p>
        `
          )
          .join("")}
      </div>
      <div class="course-price-block">
        <p class="course-price">${course.price}</p>
        <span> ${course.priceNote} </span>
      </div>
      <button class="card-btn btn-primary">Tilmeld dig</button>
    </div>
  `;
}

// Находим контейнер для карточек
const container = document.querySelector("#kurser .grid");

// Очищаем контейнер перед добавлением (если нужно)
container.innerHTML = "";

// Добавляем карточки циклом
courses.forEach((course) => {
  container.innerHTML += createCourseCard(course);
});
