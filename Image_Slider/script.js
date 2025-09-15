const images = document.querySelectorAll("img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dots = document.querySelectorAll("span");
const slides = document.querySelector(".slides");
let index = 0;

function showSlide(index){
    images.forEach(img => {
        img.classList.remove("active")});
    dots.forEach(dot => {
        dot.classList.remove("active2");
    })
    dots[index].classList.add("active2");
    images[index].classList.add("active");
}

next.addEventListener("click", () => {
    index = (index + 1) % images.length;
    showSlide(index);
});
prev.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    showSlide(index);
});

