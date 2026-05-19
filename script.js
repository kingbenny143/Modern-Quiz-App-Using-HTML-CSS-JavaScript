const question = document.querySelector("#question");
const options = document.querySelector("#options");
const nextBtn = document.querySelector("#nextBtn");
const result = document.querySelector("#result");

let quizData = [];

let currentQuestion = 0;

let score = 0;

let answered = false;

function showQuestion(){

    answered = false;
    const currentQuizData = quizData[currentQuestion];
    question.innerText = currentQuizData.question;
    options.innerHTML = "";
    currentQuizData.options.forEach((option) => {

        const button = document.createElement("button");
        button.innerText = option;
        options.appendChild(button);
        button.addEventListener("click", () => {
            if(answered) return;
            answered = true;

            const allButtons = options.querySelectorAll("button");

            if(option === currentQuizData.answer){
                button.style.backgroundColor = "green";
                score++;
            }
            else{
                button.style.backgroundColor ="red";
            }
            allButtons.forEach((btn) => {
                if(btn.innerText === currentQuizData.answer){
                    btn.style.backgroundColor =
                    "green";
                }
                btn.disabled = true;
            });
        });
    });
}

async function fetchQuizData(){
    try{
        const response = await fetch("questions.json");
        const data = await response.json();
        quizData = data;
        showQuestion();
    }
    catch(error){
        console.error("Error fetching quiz data:",error);
    }
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if(currentQuestion < quizData.length){
        showQuestion();
    }
    else{
        question.style.display = "none";
        options.style.display = "none";
        nextBtn.style.display = "none";
        result.innerText =`🎉 You scored ${score} out of ${quizData.length}`;
    }

});

fetchQuizData();