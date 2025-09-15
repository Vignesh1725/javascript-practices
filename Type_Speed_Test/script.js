const timer = document.querySelector(".timer");
const sentences = [
    "The quick brown fox jumps over the lazy dog.",
    "Typing tests are a fun way to improve your speed.",
    "Practice makes perfect when it comes to typing.",
    "JavaScript can be used to build interactive tools.",
    "Accuracy is just as important as speed in typing."];
let startTime, endTime;
const displaySentence = document.querySelector(".sentence");
const inputArea = document.querySelector(".input");
const button = document.querySelector(".button");
const result = document.querySelector(".result");

function start(){
    const randSentence = sentences[Math.floor(Math.random() * sentences.length)];
    displaySentence.textContent = randSentence;
    inputArea.value = "";
    inputArea.disabled = false;
    inputArea.focus();
    startTime = new Date().getTime();

    inputArea.oninput = function () {
        if (inputArea.value === randSentence) {
            endTime = new Date().getTime();
            const timeTaken = (endTime - startTime) / 1000;
            const words = randSentence.length / 5;
            const wpm = Math.round((words / timeTaken) * 60);
            result.innerText = `Result : Your Typing Speed is ${wpm} WPM`;
            inputArea.disabled = true;
        }
    };
}

button.addEventListener("click", start);