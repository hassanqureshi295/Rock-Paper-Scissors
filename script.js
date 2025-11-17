let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userS = document.querySelector("#user-score");
const compS = document.querySelector("#pc-score");
const reset = document.querySelector("#reset");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIDX = Math.floor(Math.random() * 3);
    return options[randIDX];
}


const showWinner = (userWin) => {
    if (userWin){
        userScore++;
        userS.innerHTML = userScore;
        msg.innerHTML = "You Win!";
        msg.style.backgroundColor = "green";
    }
    else {
        compScore++;
        compS.innerHTML = compScore;
        msg.innerHTML = "You Loose!";
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) =>{
    const compChoice = genCompChoice();
    console.log("User choice: ", userChoice);
    console.log("Computer choice: ", compChoice);

    if (userChoice == compChoice){
        // Draw game
        console.log("DRAW");
        msg.innerHTML = "DRAW!";
        msg.style.backgroundColor = "blue";
    }
    else{
        let userWin = true;
        if (userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin);
    }
}

choices.forEach((choice) => {
    console.log(choice)
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})

reset.addEventListener("click", () => {
    userS.innerHTML = 0;
    compS.innerHTML = 0;
})