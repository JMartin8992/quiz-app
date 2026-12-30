let quizContainer = document.getElementById("quizContainer");
let progress = document.getElementById("progress");
let qtn = document.getElementById("qtn");
let choice = document.getElementById("choice");
let restartBtn = document.getElementById("restartBtn");
let resultsPanel = document.getElementById("resultsPanel");
let scoreBox = document.getElementById("scoreBox");

const questions = [
    {question: "Which tag creates a clickable button", choices: ["<div>", "<br>", "<button>"], answer: 2},
    {question: "Which tag creates a div", choices: ["<div>", "<br>", "<button>"], answer: 0},
    {question: "Which tag creates a heading", choices: ["<h1>", "<br>", "<button>"], answer: 0},
]

let currentQtn = 0;
let score = 0;

function showQuestion(){
    qtn.textContent = questions[currentQtn].question;
    choice.textContent = "";
    const currentChoice = questions[currentQtn].choices;
    for(let i = 0; i < currentChoice.length; i++){
         let choiceBtn = document.createElement("button");
         choiceBtn.textContent = currentChoice[i];
         choice.append(choiceBtn);
        
         choiceBtn.addEventListener("click", function(){
            const answer = questions[currentQtn].answer;
            if(answer === i) {
                console.log("Correct");
                score++;
                scoreBox.textContent = score + " out of " + questions.length;
            }
            else {
                console.log("wrong");
            }
            currentQtn++;
            if(currentQtn < questions.length){
                showQuestion();

            }
            else {
                qtn.textContent = "Quiz Complete";
                choice.textContent = "";

            }
         });
    
    }
    
}
showQuestion();



// In plain words: after the third click there is no next question, so ask before you draw. You don't need a new idea, just an if and .length.

// Your task, one small step: in the click listener, after currentQtn goes up:

// if there's still a question left, call showQuestion()
// otherwise, just console.log("Quiz finished")

// No score screen yet. Get the ending working first.

// One trap to think about: should your condition use < or <= against questions.length? You met this with loops. Predict what <= would do, then write the one you trust.
