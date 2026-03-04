const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
const navlink = document.querySelectorAll(".nav-links a");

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
