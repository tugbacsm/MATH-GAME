let remainingTime = 10;
let startTime = 0;
let totalTime = 0;
let questionCount = 1;
let correct = 0;
let incorrect = 0;
let blank = 0;
let score = 0;
let timer = null;
let correctAnswer = 0;
let previousQuestion = "";
let questionActive = true;
let selection = "";
let x;
let gameNo = 0;
let games = [];

const gameHistory = document.getElementById("gameHistory");
const question = document.getElementById("question");
const time = document.getElementById("time");
const answerInput = document.getElementById("answerInput");
const questionNo = document.getElementById("questionNo");
const gameArea = document.getElementById("gameArea");
const resultArea = document.getElementById("resultArea");
const selectionArea = document.getElementById("selectionArea");
const operationSelect = document.getElementById("operationSelect");
const messages = document.getElementById("messages");

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomOperation() {
    if (selection) return selection;
    const operations = ["+", "-", "*", "/"];
    return operations[Math.floor(Math.random() * operations.length)];
}

function generateRandomQuestion() {
    let operation = randomOperation();
    let num1, num2;
    let controlQuestion = "" ;
    do{
        if (operation === "+") {
        num1 = randomNumber(1, 200);
        num2 = randomNumber(1, 200);
    } else if (operation === "-") {
        num1 = randomNumber(1, 200);
        num2 = randomNumber(1, 200);
        if (num2 > num1) [num1, num2] = [num2, num1];
    } else if (operation === "*") {
        num1 = randomNumber(1, 10);
        num2 = randomNumber(1, 10);
    } else { 
        num2 = randomNumber(1, 20);
        x = randomNumber(1, 20);
        num1 = num2 * x;
    }
    controlQuestion = `${num1} ${operation} ${num2}`;
    }while(controlQuestion === previousQuestion);

    switch (operation) {
        case "+": correctAnswer = num1 + num2; break;
        case "-": correctAnswer = num1 - num2; break;
        case "*": correctAnswer = num1 * num2; break;
        case "/": correctAnswer = x ; break; 
    }

    question.innerText = `${num1} ${operation} ${num2} = ?`;

    previousQuestion = controlQuestion;
}

function gameStart() {
    clearInterval(timer);
    questionActive = true;

    selection = operationSelect.value;
    selectionArea.classList.add("hidden");
    gameArea.classList.remove("hidden");

    remainingTime = 10;
    totalTime = 0;
    questionCount = 1;
    correct = 0;
    incorrect = 0;
    blank = 0;
    score = 0;

    time.innerText = remainingTime;
    questionNo.innerText = questionCount;

    startTime = Date.now();

    generateRandomQuestion();
    timer = setInterval(meter, 1000);
    answerInput.focus();
}

function meter() {
    remainingTime--;
    time.innerText = remainingTime;
    
    if (remainingTime <= 3) {
        time.classList.add("warning");
    } else {
        time.classList.remove("warning");
    }
    
    if (remainingTime <= 0) {
        if (!questionActive) return;
        questionActive = false;
        blank++;
        answerInput.className = "blank";
        setTimeout(nextQuestion, 600);
    }
}
function checkAnswer() {
    if (!questionActive) return;
    questionActive = false;
    clearInterval(timer);

    let input = answerInput.value.trim();

    if (input === "") {
        blank++;
        answerInput.className = "blank";
    
    } else if (Number(input) === correctAnswer) {
        correct++;
        score += 10;
        answerInput.className = "correct";
    } else {
        incorrect++;
        score -= 5;
        answerInput.className = "wrong";
    }

    setTimeout(nextQuestion, 600);
}

function nextQuestion() {
    answerInput.value = "";
    answerInput.className = "";

    questionCount++;
    if (questionCount > 10) {
        finished();
        return;
    }

    questionActive = true;
    remainingTime = 10;
    time.innerText = remainingTime;
    questionNo.innerText = questionCount;

    generateRandomQuestion();
    clearInterval(timer);
    timer = setInterval(meter, 1000);

    answerInput.focus();
}

function finished() {
    clearInterval(timer);

    let endTime = Date.now();
    totalTime = Math.floor((endTime - startTime) / 1000);

    document.getElementById("score").innerText = score;
    document.getElementById("correct").innerText = correct;
    document.getElementById("wrong").innerText = incorrect;
    document.getElementById("blank").innerText = blank;
    document.getElementById("totalTime").innerText = totalTime;
    gameNo++;

    let message = "";
    if (score >= 90) message = " Excellent score! ";
    else if (score >= 70) message = " Very good score! ";
    else if (score >= 50) message = " Good score! ";
    else if (score >= 20) message = " Improveable score! ";
    else message = " Bad score! ";
    messages.innerHTML = `<strong>${message}</strong>`;

    games.push({
        no: gameNo,
        operation: selectionText(),
        score: score,
        correct: correct,
        incorrect: incorrect,
        blank: blank,
        time: totalTime,
        message: message
    });

    printNormalGames();

    gameArea.classList.add("hidden");
    resultArea.classList.remove("hidden");
}

function selectionText() {
    if (selection === "+") return "Addition";
    if (selection === "-") return "Subtraction";
    if (selection === "*") return "Multiplication";
    if (selection === "/") return "Division";
    return "Random";
}

function printNormalGames() {
    gameHistory.innerHTML = "";
    games.forEach((game) => {
        gameHistory.innerHTML += `
            <b>Game ${game.no}</b> (${game.operation})<br>
            Score: ${game.score}<br>
            Correct: ${game.correct} | Wrong: ${game.incorrect} | Blank: ${game.blank}<br>
            Time: ${game.time}s<br> ${game.message} <br><br>
        `;
    });
}

function printGamesByScore() {
    gameHistory.innerHTML = "";
    games
        .slice()
        .sort((a, b) => b.score - a.score)
        .forEach((game, index) => {
            gameHistory.innerHTML += `
                <b>${index + 1}. Place</b> (Game ${game.no})<br>
                (${game.operation})<br>
                Score: ${game.score}<br>
                Correct: ${game.correct} | Wrong: ${game.incorrect} | Blank: ${game.blank}<br>
                Time: ${game.time}s<br> ${game.message} <br><br>
            `;
        });
}

function playAgain() {
    resultArea.classList.add("hidden");
    selectionArea.classList.remove("hidden");
    messages.innerHTML = "";
}

answerInput.addEventListener("keydown", e => {
    if (e.key === "Enter") checkAnswer();
});

document.getElementById("gonder").addEventListener("click", checkAnswer);