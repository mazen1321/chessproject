const quizData = [
    {
        question: "Who is considered the greatest chess player of all time?",
        a: "Garry Kasparov",
        b: "Magnus Carlsen",
        c: "Bobby Fischer",
        d: "Anatoly Karpov",
        correct: "b"
    },
    {
        question: "Which piece can only move diagonally?",
        a: "Knight",
        b: "Rook",
        c: "Bishop",
        d: "Queen",
        correct: "c"
    },
    {
        question: "What is the term for a draw in chess?",
        a: "Checkmate",
        b: "Stalemate",
        c: "Resignation",
        d: "Fork",
        correct: "b"
    },
    {
        question: "Who was the first official world chess champion?",
        a: "Wilhelm Steinitz",
        b: "Emanuel Lasker",
        c: "José Capablanca",
        d: "Alexander Alekhine",
        correct: "a"
    },
    {
        question: "Which country has won the most Chess Olympiads?",
        a: "Russia",
        b: "USA",
        c: "China",
        d: "India",
        correct: "a"
    }
];

const quizContainer = document.getElementById('quiz');
const resultsContainer = document.getElementById('results');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');

function buildQuiz() {
    const output = [];
    quizData.forEach((currentQuestion, questionNumber) => {
        const answers = [];
        for (let letter in currentQuestion) {
            if (letter !== 'question' && letter !== 'correct') {
                answers.push(
                    `<label>
                        <input type="radio" name="question${questionNumber}" value="${letter}">
                        ${letter} :
                        ${currentQuestion[letter]}
                    </label>`
                );
            }
        }
        output.push(
            `<div class="question"> ${currentQuestion.question} </div>
            <div class="answers"> ${answers.join('')} </div>`
        );
    });
    quizContainer.innerHTML = output.join('');
}

function showResults() {
    const answerContainers = quizContainer.querySelectorAll('.answers');
    let numCorrect = 0;
    quizData.forEach((currentQuestion, questionNumber) => {
        const answerContainer = answerContainers[questionNumber];
        const selector = `input[name=question${questionNumber}]:checked`;
        const userAnswer = (answerContainer.querySelector(selector) || {}).value;
        if (userAnswer === currentQuestion.correct) {
            numCorrect++;
            answerContainers[questionNumber].style.color = 'green';
        } else {
            answerContainers[questionNumber].style.color = 'red';
        }
    });
    resultsContainer.innerHTML = `${numCorrect} out of ${quizData.length}`;
}

function resetQuiz() {
    buildQuiz();
    resultsContainer.innerHTML = '';
}
buildQuiz();

submitButton.addEventListener('click', showResults);
resetButton.addEventListener('click', resetQuiz);

