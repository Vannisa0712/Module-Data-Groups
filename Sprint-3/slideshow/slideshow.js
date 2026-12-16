const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
    "./assets/cute-cat-d.svg",
];

const image = document.querySelector("#carousel-img");
const forwardButton = document.querySelector("#forward-btn");
const backwardButton = document.querySelector("#backward-btn");
const autoForwardButton = document.querySelector("#auto-forward");
const autoBackwardButton = document.querySelector("#auto-backward");
const stopButton = document.querySelector("#stop");

let currentIndex = 0;
let slideshowTimer = null;

function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    image.src = images[currentIndex];
}

function startSlideshow(direction) {
    clearInterval(slideshowTimer);
    autoForwardButton.disabled = true;
    autoBackwardButton.disabled = true;
    slideshowTimer = setInterval(() => {
        showImage(currentIndex + direction);
    }, 2000);
}

forwardButton.addEventListener("click", () => showImage(currentIndex + 1));
backwardButton.addEventListener("click", () => showImage(currentIndex - 1));
autoForwardButton.addEventListener("click", () => startSlideshow(1));
autoBackwardButton.addEventListener("click", () => startSlideshow(-1));
stopButton.addEventListener("click", () => {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
    autoForwardButton.disabled = false;
    autoBackwardButton.disabled = false;
});

showImage(0);
