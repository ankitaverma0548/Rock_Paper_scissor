let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", " paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];  
}

const drawGame = () => {
    // console.log("game is draw...");
    msg.innerText = "Game was draw...";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, comChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you win!");
        msg.innerText = `You win! Your ${userChoice} beats ${comChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        console.log("you lose.");
        msg.innerText = `You lose. ${comChoice} beats  Your ${userChoice}`;;
        msg.style.backgroundColor = "red";
    }
}


const playGame = (userChoice) => {
    console.log("user choice = ", userChoice)
    const comChoice = genCompChoice();
    console.log("computer choice = ", comChoice);


    if(userChoice === comChoice){
        //draw..
        drawGame();
    }
    else{
        let userWin = true;
        if( userChoice === "rock"){
            // scissor,paper
            userWin = comChoice === "paper"? false : true;
        }
        else if ( userChoice === "paper"){
            //rock, scissor
            userWin = comChoice === "scissor"? false : true;
        }
        else{
            //rock , paper
            userWin = comChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, comChoice);
    }
   
}

choices.forEach( (choice) => {
    choice.addEventListener( "click", () => {
        const userChoice = choice.getAttribute("id");   
        // console.log("choice was clicked", userChoice);
        playGame(userChoice)
    });
});


