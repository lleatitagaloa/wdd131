
// Home page image carousel
const heroImages = [
    "../images/diffuser-foyer.jpeg",
    "../images/diffuser-bathroom.jpeg",
    "../images/diffuser-bedroom.jpeg",
    "../images/diffuser-kitchen.jpeg"
];

let currentImage = 0;

const heroImage = document.querySelector("#hero-image");

function changeHeroImage() {
    heroImage.style.opacity = 0;

    setTimeout(() => {
        currentImage++;

        if (currentImage === heroImages.length) {
            currentImage = 0;
        }

        heroImage.src = heroImages[currentImage];
        heroImage.style.opacity = 1;
    }, 1000);
}

if (heroImage) {
    setInterval(changeHeroImage, 6000);
}
