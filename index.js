const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
const navlink = document.querySelectorAll(".nav-links a");
const year = document.getElementById("date");

// hamburger menu
hamburger.addEventListener("click", function () {
  navLinks.classList.toggle("active");
  darkBtn.classList.toggle("active");
});
// display none for nav link when clicked.
navlink.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

const currentYear = new Date().getFullYear();
year.textContent = currentYear;
