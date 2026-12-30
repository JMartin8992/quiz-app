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
scoreBox.textContent = "Score: 0";
function showQuestion(){
    qtn.textContent = questions[currentQtn].question;
    choice.textContent = "";
    const currentChoice = questions[currentQtn].choices;
    for(let i = 0; i < currentChoice.length; i++){
         let choiceBtn = document.createElement("button");
         choiceBtn.textContent = currentChoice[i];
         choice.append(choiceBtn);
            //restartBtn.style.display = "none"; // this will hide the button everytime they bring in new qtns
        
         choiceBtn.addEventListener("click", function(){
            const answer = questions[currentQtn].answer;
            if(answer === i) {
                console.log("Correct");
                score++;
                scoreBox.textContent = "Score: " + score + " out of " + questions.length;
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
                scoreBox.textContent = "Score: " + score + " out of " + questions.length;
                restartQuiz();
                 restartBtn.style.display = "block";
            }
         });
    
    }
    
}
showQuestion();

function restartQuiz(){
    restartBtn.style.display = "none";
    restartBtn.addEventListener("click", function(){
        currentQtn = 0;
        score = 0;
        scoreBox.textContent = "Score: 0";
        showQuestion();
         restartBtn.style.display = "none";
    })
}

// Then add the last feature, Restart Quiz. Your restartBtn is already selected. A click should put the quiz back as it was at the start:

// Which two variables need resetting?
// What should scoreBox say?
// Which one function call redraws the first question?

// Predict first: if you only call that function and reset nothing, what will happen? Think about what currentQtn holds after the quiz ends.

// Write the listener outside showQuestion() and send it to me. A nice extra: show the button only when the quiz is over. 🔁