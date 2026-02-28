const darkBtn = document.querySelector(".theme");
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

darkBtn.addEventListener("click", function () {
  // toggle dark mode on body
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
