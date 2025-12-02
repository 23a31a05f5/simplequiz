const questions = [
    {
        question: "What does “HTTP” stand for?",
        answers: [
            {text: "HyperText Transfer Protocol", correct: true},
            {text: "Hyperlink Text Transfer Process", correct: false},
            {text: "High Transfer Text Protocol", correct: false},
            {text: "Hyper Tool Transfer Program", correct: false},
        ]
    },
    {
        question: "Which company created the Android operating system?",
        answers: [
            {text: "Apple", correct: false},
            {text: "Google", correct: true},
            {text: "Microsoft", correct: false},
            {text: "IBM", correct: false},
        ]

    },
    {
        question: "Which of the following is NOT an operating system?",
        answers: [
            {text: "Windows", correct: false},
            {text: "Linux", correct: false},
            {text: "Oracle", correct: true},
            {text: "macOS", correct: false},
        ]
    },
    {
        question: "Which technology is used to secure communication over the internet?",
        answers: [
            {text: "SSL", correct: true},
            {text: "FTP", correct: false},
            {text: "SMTP", correct: false},
            {text: "POP3", correct: false},
        ]
    },
    {
        question: "Which programming language is commonly used for artificial intelligence?",
        answers: [
            {text: "Python", correct: true},
            {text: "HTML", correct: false},
            {text: "CSS", correct: false},
            {text: "SQL", correct: false},
        ]
    },
    {
        question: "Which protocol is used for sending emails?",
        answers: [
            {text: "FTP", correct: false},
            {text: "SMTP", correct: true},
            {text: "HTTP", correct: false},
            {text: "IMAP", correct: false},
        ]
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answers: [
            {text: "var", correct: false},
            {text: "let", correct: false},
            {text: "const", correct: false},
            {text: "All of the above", correct: true},
        ]
    },{
        question: "Which operator checks both value and type in js?",
        answers: [
            {text: "===", correct: true},
            {text: "==", correct: false},
            {text: "!=", correct: false},
            {text: "=", correct: false},
        ]
    },{
        question: "Docker is primarily used for?",
        answers: [
            {text: "Creating files", correct: false},
            {text: "Virtualizing containers", correct: true},
            {text: "Designing user interfaces", correct: false},
            {text: "Writing code faster", correct: false},
        ]
    },{
        question: "Which keyword is used to inherit a class in Java?",
        answers: [
            {text: "implements", correct: false},
            {text: "super", correct: false},
            {text: "inherit", correct: false},
            {text: "extends", correct: true},
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestions();
}

function showQuestions(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo= currentQuestionIndex+1;
    questionElement.innerHTML=questionNo+". "+ currentQuestion.question;
    currentQuestion.answers.forEach(answer =>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}

function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn =e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    } );
    nextButton.style.display = "block";

}


function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display="block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestions();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex<questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})
startQuiz();