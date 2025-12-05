let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


//generating computer choice randomly
const genCompChoice = () =>{
    const options = ["Rock", "Paper", "Scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () =>{
    console.log("Game was Draw !");

    msg.innerText = "GAME WAS DRAW !";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        console.log("You Win !");

        msg.innerText = `YOU WIN ! , Your ${userChoice} Beats ${compChoice}`;
        msg.style.backgroundColor = "Green";
        userScore++;
        userScorePara.innerText = userScore;
    }else{
        console.log("You Lost !");

        msg.innerText = `YOU LOST ! , ${compChoice} Beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
        compScore++;
        compScorePara.innerText = compScore;
    }
}

const playGame = (userChoice) => {
    //user's choice
    console.log("User Choice : ",userChoice);

    //computer choice
    const compChoice = genCompChoice();
    console.log("Computer Choice : ",compChoice);

    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "Rock"){
            userWin = compChoice === "Scissor" ? true : false;
        }else if(userChoice === "Paper"){
            userWin = compChoice === "Rock" ? true : false;
        }else{
            userWin = compChoice === "Paper" ? true : false;
        }
        showWinner(userWin,userChoice,compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});



