let quizContainer = document.getElementById("quizContainer");
let progress = document.getElementById("progress");
let qtn = document.getElementById("qtn");
let choice = document.getElementById("choice");
let restartBtn = document.getElementById("restartBtn");
let resultsPanel = document.getElementById("resultsPanel");

const questions = [
    {question: "Which tag creates a clickable button", choices: ["<div>", "<br>", "<button>"], answer: 2},
    {question: "Which tag creates a div", choices: ["<div>", "<br>", "<button>"], answer: 0},
    {question: "Which tag creates a heading", choices: ["<h1>", "<br>", "<button>"], answer: 0},
]

let currentQtn = 0;

qtn.textContent = questions[currentQtn].question;

choice.textContent = "";
const currentChoice = questions[currentQtn].choices;

for(let i = 0; i < currentChoice.length; i++){
     let choiceDiv = document.createElement("button");
     choiceDiv.textContent = currentChoice[i];
     choice.append(choiceDiv);
    

}
