const startButton = document.getElementById("startButton");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("timer");
const holes = document.querySelectorAll(".hole");
const bompSound = document.getElementById("bomp-sound");
const endSound = document.getElementById("end-sound");
const highSound = document.getElementById("high-sound");
let score = 0;
let time = 30;
let isPlaying = false;
let countdown;
function randomTime(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function displayImage() {
    holes.forEach(hole => hole.classList.remove("active"));
    const randomHole = holes[Math.floor(Math.random() * holes.length)];
    randomHole.classList.add("active");
    const time = randomTime(500, 1500);
    setTimeout(() => {
        randomHole.classList.remove("active");
        if (isPlaying) {
            displayImage();
        }
    }, time);
}
function startGame() {
    score = 0;
    time = 30;
    isPlaying = true;
    startButton.disabled = true;
    startButton.textContent = "Playing...";
    scoreDisplay.textContent = `Score: ${score}`;
    timeDisplay.textContent = `Time left: ${time}`;
    countdown = setInterval(() => {
        time--;
        timeDisplay.textContent = `Time left: ${time}`;
        if (time === 0) {
            clearInterval(countdown);
            isPlaying = false;
            startButton.disabled = false;
            startButton.textContent = "Start Game";
            timeDisplay.textContent = getMessage();
            score > 20 ? highSound.play() : endSound.play();
        }
    }, 1000);
    displayImage();
}
startButton.addEventListener("click", startGame);
holes.forEach(hole => {
    hole.addEventListener("click", () => {
        if (hole.classList.contains("active")) {
            hole.classList.remove("active");
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
            bompSound.currentTime = 0;
            bompSound.play();
            const image = hole.querySelector("img");
            image.classList.add("clicked");
            setTimeout(() => {
                image.classList.remove("clicked");
            }, 300);
        }
    });
});
function getMessage() {
    if (score === 0) {
        return "You blinked, didn't you?";
    } else if (score < 10) {
        return "Nice effort! Keep practicing!";
    } else if (score < 20) {
        return "You're getting good at this!";
    } else {
        return "Wow, you're a Smasher!";
    }
}
