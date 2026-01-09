let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questions = [
    { question: "Which country launched the Luna Programme?",
      options: ["Soviet Union", "USA", "China", "France"],
      correctAnswer: "Soviet Union" },

    { question: "Which rocket was used in Project Apollo?",
      options: ["Saturn V", "Falcon Heavy", "Electron", "Atlas"],
      correctAnswer: "Saturn V" },

    { question: "First artificial satellite?",
      options: ["Voyager", "Sputnik", "Apollo 11", "Hubble"],
      correctAnswer: "Sputnik" },

    { question: "India’s first lunar mission?",
      options: ["Gaganyaan", "Chandrayaan-1", "Mangalyaan", "INSAT"],
      correctAnswer: "Chandrayaan-1" },

    { question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correctAnswer: "Mars" },

    { question: "Process powering stars?",
      options: ["Combustion", "Nuclear Fusion", "Fission", "Radiation"],
      correctAnswer: "Nuclear Fusion" },

    { question: "Largest planet in our solar system?",
      options: ["Earth", "Saturn", "Jupiter", "Neptune"],
      correctAnswer: "Jupiter" },

    { question: "Who founded ISRO?",
      options: ["Vikram Sarabhai", "APJ Abdul Kalam", "Homi Bhabha", "CV Raman"],
      correctAnswer: "Vikram Sarabhai" },

    { question: "Which telescope studies deep space?",
      options: ["Kepler", "James Webb", "Hubble", "All of these"],
      correctAnswer: "All of these" },

    { question: "First human to walk on the Moon?",
      options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"],
      correctAnswer: "Neil Armstrong" }
];

function startTimer() {
    timeLeft = 15;
    document.getElementById("timer").innerText = `⏱ ${timeLeft}s`;
    clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `⏱ ${timeLeft}s`;
        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function displayQuestion() {
    const q = questions[currentQuestionIndex];
    document.getElementById("question").innerText = q.question;

    const options = document.getElementsByClassName("option");
    q.options.forEach((opt, i) => {
        options[i].innerText = opt;
        options[i].disabled = false;
    });

    document.getElementById("progress").innerText =
        `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    document.getElementById("score").innerText = `Score: ${score}`;

    document.getElementById("progress-fill").style.width =
        ((currentQuestionIndex + 1) / questions.length) * 100 + "%";

    document.getElementById("result").innerText = "";
    startTimer();
}

function checkAnswer(btn) {
    clearInterval(timer);
    if (btn.innerText === questions[currentQuestionIndex].correctAnswer) {
        score++;
        document.getElementById("result").innerText = "✅ Correct!";
    } else {
        document.getElementById("result").innerText = "❌ Wrong!";
    }
    nextQuestion();
}

function nextQuestion() {
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            document.getElementById("quiz-container").innerHTML = `
                <h2>🎉 Quiz Completed</h2>
                <p>Your Score: <b>${score}/${questions.length}</b></p>
                <button onclick="location.reload()" class="option">Restart Quiz</button>
                <p class="credit">CODED BY <span>ARUN</span></p>
            `;
        }
    }, 700);
}

displayQuestion();
