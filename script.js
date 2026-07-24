const photos = [
    "photo1.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg",
    "photo5.jpg",
    "photo6.jpg",
    "photo7.jpg",
    "photo8.jpg",
    "photo9.jpg",
    "photo10.jpg",
    "photo11.png"
];

let current = 0;

function nextPhoto() {
    current++;

    if (current >= photos.length) {
        current = 0;
    }

    document.getElementById("photo").src = photos[current];
}

window.onload = function () {
    const music = document.getElementById("bgmusic");

    document.body.addEventListener("click", function () {
        music.play();
    }, { once: true });
};
