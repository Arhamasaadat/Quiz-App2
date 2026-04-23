var currentUser = "";
var totalTime = 120;
var timeLeft = totalTime;
var timer;

var index = 0;
var score = 0;

function login() {
    var name = document.getElementById("UserName").value;
    var pass = document.getElementById("password").value;

    if (name && pass) {

        currentUser = name;

        Swal.fire({
            title: "Welcome " + name + " 🎉",
            text: "Quiz is starting...",
            icon: "success",
            timer: 1200,
            showConfirmButton: false
        }).then(() => {
            window.open("quiz.html", "_blank");
        });

    } else {
        Swal.fire({
            title: "⚠️ Fill all fields",
            icon: "warning"
        });
    }
}

/* LOGOUT */
function logout() {
    Swal.fire({
        title: "Logout?",
        icon: "warning",
        showCancelButton: true
    }).then((res) => {
        if (res.isConfirmed) {
            window.close();
        }
    });
}

/* QUESTIONS */
var QuizData = [
    {
        question: "Q1: Which method converts JSON string into object?",
        Option1: "JSON.parse()",
        Option2: "JSON.stringify()",
        Option3: "JSON.convert()",
        Option4: "JSON.object()",
        Answer: "JSON.parse()"
    },
    {
        question: "Q2: What does DOM stand for?",
        Option1: "Document Object Model",
        Option2: "Data Object Model",
        Option3: "Digital Object Model",
        Option4: "None",
        Answer: "Document Object Model"
    },
    {
        question: "Q3: Which keyword is block scoped?",
        Option1: "var",
        Option2: "let",
        Option3: "Both",
        Option4: "None",
        Answer: "let"
    },
    {
        question: "Q4: Which symbol is used for comments?",
        Option1: "//",
        Option2: "##",
        Option3: "**",
        Option4: "!!",
        Answer: "//"
    },
    {
        question: "Q5: Strict equality operator?",
        Option1: "==",
        Option2: "===",
        Option3: "=",
        Option4: "!=",
        Answer: "==="
    },
    {
        question: "Q6: console.log() is used for?",
        Option1: "Input",
        Option2: "Output in console",
        Option3: "Styling",
        Option4: "Database",
        Answer: "Output in console"
    },
    {
        question: "Q7: Click event?",
        Option1: "onhover",
        Option2: "onclick",
        Option3: "onchange",
        Option4: "onload",
        Answer: "onclick"
    }
];

/* TIMER */
function startTimer() {
    clearInterval(timer);

    timer = setInterval(function () {
        document.getElementById("timer").innerHTML =
            "⏱️ Time Left: " + timeLeft + "s";

        timeLeft--;

        if (timeLeft < 0) {
            clearInterval(timer);
            finishQuiz();
        }
    }, 1000);
}

/* DISPLAY QUESTION */
function displayQuestion() {
    var q = QuizData[index];

    document.getElementById("quizcontainer").innerHTML = `
        <div id="timer" class="timer"></div>
        <div class="question">${q.question}</div>

        <label class="option-label">
            <input type="radio" name="opt" value="${q.Option1}"> ${q.Option1}
        </label>

        <label class="option-label">
            <input type="radio" name="opt" value="${q.Option2}"> ${q.Option2}
        </label>

        <label class="option-label">
            <input type="radio" name="opt" value="${q.Option3}"> ${q.Option3}
        </label>

        <label class="option-label">
            <input type="radio" name="opt" value="${q.Option4}"> ${q.Option4}
        </label>

        <div class="btn-group">
            <button class="btn-back" onclick="previousQuestion()">⬅ Back</button>
            <button class="btn-next" onclick="nextQuestion()">
                ${index === QuizData.length - 1 ? "Submit 🎯" : "Next ➡"}
            </button>
        </div>
    `;

    startTimer();
}

/* NEXT */
function nextQuestion() {
    var opts = document.getElementsByName("opt");

    for (var i = 0; i < opts.length; i++) {
        if (opts[i].checked) {
            if (opts[i].value === QuizData[index].Answer) {
                score++;
            }
        }
    }

    index++;

    if (index < QuizData.length) {
        displayQuestion();
    } else {
        finishQuiz();
    }
}

/* BACK */
function previousQuestion() {
    if (index > 0) {
        index--;
        displayQuestion();
    }
}

/* RESULT */
function finishQuiz() {
    clearInterval(timer);

    var percentage = Math.round((score / QuizData.length) * 100);

    var message = percentage >= 70
        ? "🎉 Congratulations! You Passed!"
        : "😢 You Failed. Try Again!";

    document.getElementById("quizcontainer").innerHTML = `
        <h2>${message}</h2>
        <p><b>Name:</b> ${currentUser}</p>
        <p><b>Score:</b> ${score}/${QuizData.length}</p>
        <p><b>Percentage:</b> ${percentage}%</p>

        <button onclick="location.reload()">🔄 Restart</button>
    `;
}

/* START */
window.onload = function () {
    if (window.location.pathname.includes("quiz.html")) {
        displayQuestion();
    }
};