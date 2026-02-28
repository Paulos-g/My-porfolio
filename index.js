const darkBtn = document.querySelector(".theme");
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
const navlink = document.querySelectorAll(".nav-links a");

darkBtn.addEventListener("click", function () {
  // toggle dark mode on body
  if (this) {
    navLinks.classList.remove("active");
  }
  document.body.classList.toggle("dark");

  //icon
  const icon = document.querySelector("i");

  if (document.body.classList.contains("dark")) {
    //if it is dark show sun icon
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    icon.style.color = "white";
  } else {
    // if it is light show daek icon
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    icon.style.color = "black";
  }
});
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
