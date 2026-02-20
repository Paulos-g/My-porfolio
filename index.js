
const darkBtn = document.getElementById("dark-mode");
const nameContainer= document.querySelector(".name-container");
const skillContainer=document.getElementById("Skills");
 
darkBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  nameContainer.classList.toggle("dark");
  skillContainer.classList.toggle("dark");
  

});

