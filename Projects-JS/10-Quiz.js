const quizData = [
    {
        q: "Who has the most centuries in international cricket?",
        options: ["Sachin Tendulkar", "Virat Kohli", "Ricky Ponting", "Jacques Kallis"],
        answer: "Sachin Tendulkar"
    },
    {
        q: "Which country won the first ICC World Cup?",
        options: ["Australia", "England", "West Indies", "India"],
        answer: "West Indies"
    },
    {
        q: "Who is called the God of Cricket?",
        options: ["Virat Kohli", "MS Dhoni", "Sachin Tendulkar", "Don Bradman"],
        answer: "Sachin Tendulkar"
    },
    {
        q: "Highest individual ODI score?",
        options: ["200", "264", "237", "275"],
        answer: "264"
    },
    {
        q: "Most wickets in Test cricket?",
        options: ["Shane Warne", "Muralitharan", "Anderson", "Kumble"],
        answer: "Muralitharan"
    }
];

// RANDOM QUESTIONS
quizData.sort(() => Math.random() - 0.5);

let index = 0;
let score = 0;
let time = 30;
let timer;

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const progress = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");

// LOAD QUESTION
function loadQuestion() {
    clearInterval(timer);
    time = 30;
    startTimer();

    progress.style.width = `${(index / quizData.length) * 100}%`;

    const q = quizData[index];
    quiz.innerHTML = `
        <div class="question">${q.q}</div>
        ${q.options.map(opt =>
            `<label class="option">
                <input type="radio" name="answer" value="${opt}"> ${opt}
            </label>`
        ).join("")}
    `;
}

function startTimer() {
    document.getElementById("timer").textContent = `Time: ${time}s`;
    timer = setInterval(() => {
        time--;
        document.getElementById("timer").textContent = `Time: ${time}s`;
        if (time === 0) {
            nextBtn.click();
        }
    }, 1000);
}

// NEXT BUTTON
nextBtn.onclick = () => {
    clearInterval(timer);

    const selected = document.querySelector('input[name="answer"]:checked');
    const correct = quizData[index].answer;

    if (selected) {
        if (selected.value === correct) {
            score++;
            selected.parentElement.classList.add("correct");
        } else {
            selected.parentElement.classList.add("wrong");
        }
    }

    index++;

    setTimeout(() => {
        if (index < quizData.length) {
            loadQuestion();
        } else {
            quiz.innerHTML = "";
            nextBtn.style.display = "none";
            result.innerHTML = `🎉 Score: ${score} / ${quizData.length}`;
            progress.style.width = "100%";
        }
    }, 800);
};

// DARK MODE
document.getElementById("darkMode").onclick = () => {
    document.body.classList.toggle("dark");
};

// START
loadQuestion();
