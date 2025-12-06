// Simple cybersecurity quiz data
const questions = [
    {
        question: "Which password is the strongest?",
        choices: ["password123", "MyDog2024", "R$8!pLk23#qT"],
        answer: 2
    },
    {
        question: "What is phishing?",
        choices: ["A sport", "Fake messages designed to steal info", "A software update"],
        answer: 1
    },
    {
        question: "What should you do before clicking a link?",
        choices: ["Click fast before it expires", "Hover to preview the URL", "Forward it to a friend"],
        answer: 1
    },
    {
        question: "Public Wi-Fi is safe to use for:",
        choices: ["Bank logins", "Online shopping", "Nothing sensitive"],
        answer: 2
    }
];

function loadQuiz() {
    const container = document.getElementById("quiz-container");
    container.innerHTML = "";

    questions.forEach((q, index) => {
        let block = `<p><strong>${index + 1}. ${q.question}</strong></p>`;
        q.choices.forEach((choice, i) => {
            block += `
                <label>
                    <input type="radio" name="q${index}" value="${i}">
                    ${choice}
                </label>
            `;
        });
        container.innerHTML += block + "<hr>";
    });
}

loadQuiz();

// Score calculation
document.getElementById("submit-btn").addEventListener("click", () => {
    let score = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && Number(selected.value) === q.answer) {
            score++;
        }
    });

    document.getElementById("result").textContent =
        `You scored ${score} out of ${questions.length}.`;
});
