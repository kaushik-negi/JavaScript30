
const sounds = {
    A: "one",
    S: "two",
    D: "three",
    F: "four",
    G: "five",
    H: "six",
    J: "seven",
    K: "eight",
    L: "nine"
};

const buttons = document.querySelectorAll(".drum")

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const key = button.textContent.trim()[0];
        const audio = document.getElementById(sounds[key]);
        if (audio) audio.play();
    })
})
