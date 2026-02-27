const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>", 
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>",
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>",
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>",
	}
]

const arrow_right = document.querySelector(".arrow_right");
const arrow_left = document.querySelector(".arrow_left");
const dotsContainer = document.querySelector(".dots");

slides.forEach((slide, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.dataset.index = index;
    if (index === 0) dot.classList.add("dot_selected");
    dotsContainer.appendChild(dot);
});

let currentIndex = 0;

function goToSlide(index) {
    const bannerImg = document.querySelector(".banner-img");
    const bannerText = document.querySelector("#banner p");

    document.querySelector(`.dot[data-index='${currentIndex}']`).classList.remove("dot_selected"); // ← ici
    
    currentIndex = (index + slides.length) % slides.length;

    bannerImg.src = `./assets/images/slideshow/${slides[currentIndex].image}`;
    bannerText.innerHTML = slides[currentIndex].tagLine;

    document.querySelector(`.dot[data-index='${currentIndex}']`).classList.add("dot_selected"); // ← et ici
}

arrow_right.addEventListener("click", () => goToSlide(currentIndex + 1));
arrow_left.addEventListener("click", () => goToSlide(currentIndex - 1));