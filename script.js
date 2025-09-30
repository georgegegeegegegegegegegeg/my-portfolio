// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const colors =["#00adb5", "#ff4c60", "#1f4068", "#29c7ac"];
let i=0;

setInterval(()=>{
  document.body.style.backgroundColor = colors[i];
  i = (i+1)% colors.length;
}, 5000);//changes every 5 seconds

const images = ["images/images1.jpg", "images/images2.jpg", "images/images3.jpg"];
let index = 0;
const pic = document.getElementById("profilePic");

function changePhoto() {
  pic.style.opacity = 0; // fade out
  setTimeout(() => {
    index = (index + 1) % images.length;
    pic.src = images[index];
    pic.style.opacity = 1; // fade in
  }, 1000); // matches transition duration
}
    
