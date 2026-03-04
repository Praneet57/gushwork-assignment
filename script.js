const stickyHeader = document.getElementById("stickyHeader");
const heroSection = document.querySelector(".hero");

window.addEventListener("scroll", function () {

  const heroHeight = heroSection.offsetHeight;

  if (window.scrollY > heroHeight) {
    stickyHeader.classList.add("show");
  } else {
    stickyHeader.classList.remove("show");
  }

});

const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".carousel-slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

function updateCarousel() {
  const slideWidth = slides[0].offsetWidth + 20;
  track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < slides.length - 1) {
    currentIndex++;
  }
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
  }
  updateCarousel();
});