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

// let choice1 = document.createElement("div");
// let choice2 = document.createElement("div");
// let choice3 = document.createElement("div");





// Next step: the choice buttons. Replace BOY / GIRL / MUM with the current question's choices, made by JavaScript. You have every tool:

// Empty the box that holds the buttons (your tip calculator trick).
// Loop through the current question's choices.
// For each one, create a button, give it the text, and attach it to the box.

// I'm assuming choice is the box around all three buttons, not a single button. Check your HTML. And if your buttons are styled with a class, give each new one that class too.

// // Predict: how many times will your loop run, and what will the first button say? Write it, run it, and paste me the code. 
