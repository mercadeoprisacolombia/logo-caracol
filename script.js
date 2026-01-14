
const manuals = [
  "assets/manual/manual-1.pdf",
  "assets/manual/manual-2.pdf"
];

let current = 0;
const frame = document.getElementById("manualFrame");

document.querySelector(".next").onclick = () => {
  current = (current + 1) % manuals.length;
  frame.src = manuals[current];
};

document.querySelector(".prev").onclick = () => {
  current = (current - 1 + manuals.length) % manuals.length;
  frame.src = manuals[current];
};



const images = [
  "talentos/slider/foto1.jpg",
  "talentos/slider/foto2.jpg",
  "talentos/slider/foto3.jpg"
];

let current = 0;

const img = document.getElementById("sliderImage");

function nextSlide() {
  current = (current + 1) % images.length;
  img.src = images[current];
}

function prevSlide() {
  current = (current - 1 + images.length) % images.length;
  img.src = images[current];
}
