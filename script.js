// Menu toggle
const menuToggle = document.getElementById("menu-toggle");
const dropdownMenu = document.getElementById("dropdown-menu");

menuToggle.addEventListener("click", () => {
    dropdownMenu.style.display =
        dropdownMenu.style.display === "flex" ? "none" : "flex";
});


// Slider slike
const slides = document.querySelectorAll(".slide");

let index = 0;

function showSlide(i) {
  if (i < 0) index = slides.length - 1;
  else if (i >= slides.length) index = 0;
  else index = i;

  document.querySelector(".slides").style.transform = `translateX(-${index * 700}px)`;
}

setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 5000);

// Ručne strelice za listanje
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

prev.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});

next.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

// Animacija pojavljivanja teksta u sekciji "O našem uređaju"
const deviceSection = document.querySelector(".device-section");

window.addEventListener("scroll", () => {
  const sectionTop = deviceSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 100) {
    deviceSection.classList.add("visible");
  }
});