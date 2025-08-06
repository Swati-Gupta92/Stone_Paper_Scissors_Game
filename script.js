let user_score = 0;
let comp_score = 0;

const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");


const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp");

drawGame = () => {
    msg.innerText = "Game  draw";
    msg.style.backgroundColor = "#081b93"
}

const showWinner = (userWin,user_choice,comp_choice) => {
    if (userWin) {
        console.log("user win");
        user_score++;
        userScorePara.innerText = user_score;
        msg.innerText = `You win..!  your ${user_choice} beats ${comp_choice}`;
        msg.style.backgroundColor = "green";
    } else {
        console.log("computer win");
        comp_score++;
        compScorePara.innerText = comp_score;
        msg.innerText = `You lose..! ${comp_choice} beats you ${user_choice}`;
        msg.style.backgroundColor = "red";

    }

};

const genComChoice = () => {
    const option = ["rock", "paper", "scissors"];
    const randomIDX = Math.floor(Math.random() * 3);
    return option[randomIDX];
}


const playGame = (user_choice) => {
    console.log("user_choice = ", user_choice);
    const comp_choice = genComChoice();
    console.log("comp_choice = ", comp_choice);
    if (user_choice === comp_choice) {
        drawGame();
    }
    else {
        let userWin = true;
        if (user_choice === "rock") {
            userWin = comp_choice === "scissors" ? true : false;
        } else if (user_choice === "paper") {
            userWin = comp_choice === "scissors" ? false : true;

        } else if (user_choice === "scissors") {
            userWin = comp_choice === "rock" ? false : true;
        }
        showWinner(userWin,user_choice,comp_choice);
    }

};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const user_choice = choice.getAttribute("id");
        playGame(user_choice)
    });
});