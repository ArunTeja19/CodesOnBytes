let timer;
let timeLeft;

const inputBox = document.getElementById("input");
const quoteElement = document.getElementById("quote");

function startTest() {
    const startButton = document.querySelector('.info button');
    const timerElement = document.getElementById('timer');

    startButton.disabled = true;
    inputBox.disabled = false;
    inputBox.value = "";
    inputBox.focus();

    timerElement.classList.add('running');

    timeLeft = 60;
    updateTimer();

    if (timer) clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft === 0) {
            clearInterval(timer);
            startButton.disabled = false;
            timerElement.classList.remove('running');
            inputBox.disabled = true;
        }
    }, 1000);

    setRandomQuote();
}

function updateTimer() {
    const timerElement = document.getElementById('timer');
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElement.textContent = `⏱ Time left: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function setRandomQuote() {
    const quotes = [
        "The only limit to our realization of tomorrow will be our doubts of today.",
        "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        "In the end, we will remember not the words of our enemies, but the silence of our friends.",
        "We cannot solve problems with the kind of thinking we employed when we came up with them.",
        "Success usually comes to those who are too busy looking for it."
    ];

    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteElement.innerHTML = "";

    quote.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        quoteElement.appendChild(span);
    });
}

inputBox.addEventListener("input", () => {
    const quoteSpans = quoteElement.querySelectorAll("span");
    const typedChars = inputBox.value.split("");

    quoteSpans.forEach((span, index) => {
        const typedChar = typedChars[index];

        span.classList.remove("correct", "incorrect", "active");

        if (typedChar == null) return;

        if (typedChar === span.innerText) {
            span.classList.add("correct");
        } else {
            span.classList.add("incorrect");
        }
    });

    if (quoteSpans[typedChars.length]) {
        quoteSpans[typedChars.length].classList.add("active");
    }
});

function calculateSpeed() {
    const quoteText = quoteElement.innerText.trim();
    const userInput = inputBox.value.trim();

    const words = quoteText.split(" ");
    const userWords = userInput.split(" ");

    let correctWords = 0;

    for (let i = 0; i < words.length; i++) {
        if (userWords[i] === words[i]) {
            correctWords++;
        }
    }

    const accuracy = ((correctWords / words.length) * 100).toFixed(2);
    const speed = Math.round((userInput.length / 5) / 0.5);

    document.getElementById("result").innerHTML =
        `Your typing speed is <b>${speed} WPM</b> with <b>${accuracy}% accuracy</b>.`;
}
