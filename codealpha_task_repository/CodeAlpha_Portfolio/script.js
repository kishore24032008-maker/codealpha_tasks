// Simple fade-in animation when scrolling

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
sections.forEach(section => {
const top = window.scrollY;
const offset = section.offsetTop - 400;

if(top > offset){
section.style.opacity = "1";
section.style.transform = "translateY(0)";
}
});
});

sections.forEach(section => {
section.style.opacity = "0";
section.style.transform = "translateY(50px)";
section.style.transition = "all 0.6s ease";
});
