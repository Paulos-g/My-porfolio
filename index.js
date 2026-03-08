const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
const navlink = document.querySelectorAll(".nav-links a");
const year = document.getElementById("date");
const githubBtn = document.getElementById("githubIcon");
const instagramBtn = document.getElementById("instagramIcon");
const linkedInBtn = document.getElementById("linkedinIcon");
const telegramBtn = document.getElementById("telegramIcon");
const messageBtn = document.getElementById("messageBtn");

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

githubBtn.addEventListener("click", function () {
  window.location.href = "https://github.com/paulos23-coder";
});

linkedInBtn.addEventListener("click", function () {
  window.location.href = "https://linkedin.com/in/paulos-girmachew-0420473b3";
});
instagramBtn.addEventListener("click", function () {
  window.location.href = "https://instagram.com/paulos__g";
});
telegramBtn.addEventListener("click", function () {
  window.location.href = "https://t.me/Bebi_10";
});

function sendEmail() {
  let params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };
  emailjs
    .send("service_nymxupg", "template_0zx5698", params)
    .then(function () {
      alert("Email sent !!");
    })
    .catch(function (error) {
      alert("Failed to send email");
      console.log(error);
    });
}

const currentYear = new Date().getFullYear();
year.textContent = currentYear;
