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
                currentQtn = currentQtn + 1;
                showQuestion();
            }
            else {
                  console.log("wrong");
                  currentQtn = currentQtn + 1;
                  showQuestion();
            }
         });
    
    }
    
}
showQuestion();



// Wrap the lines that draw a question in function showQuestion() { ... }. That's the question text, emptying the box, and your loop. Leave let currentQtn = 0; outside.
// Call showQuestion(); once at the bottom, so question one appears.
// In the click listener, after your if / else, add one to currentQtn and call showQuestion() again.

// Predict two things before you run it:

// Why must currentQtn stay outside the function?
// What happens when you answer the third question? Think about what questions[3] holds, and check the Console.
