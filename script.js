let computerChoice;
let humanChoice;
let computerScore = 0;
let humanScore = 0;

    function getComputerChoice() {
        let choice = Math.floor(Math.random() * 3);
        switch (choice) {
            case 0: computerChoice = "rock";
            console.log(computerChoice);
            break;
            case 1: computerChoice = "paper";
            console.log(computerChoice);
            break;
            case 2: computerChoice = "scissor";
            console.log(computerChoice);
                break;
        }
    }

    function getHumanChoice() {
        let choice = prompt("Enter your choice");
        choice = choice.toLowerCase();
        if (choice === "rock" || choice === "paper" || choice === "scissor") {
            humanChoice = choice;
            console.log(humanChoice);
        }
    }

    function playRound(humanChoice) {
        if (computerChoice === "rock") {
            switch (humanChoice) {
                case "rock": console.log("TIE");
                    break;
                case "scissor": console.log("Computer wins this round");
                    computerScore++;
                    break;
                case "paper": console.log("You won this round");
                    humanScore++;
                    break;
                default: console.log("invalid choice");
            }
        } else if (computerChoice === "paper") {
            switch (humanChoice) {
                case "rock": console.log("Computer wins this round");
                    computerScore++;
                    break;
                case "scissor": console.log("You won this round");
                    humanScore++;
                    break;
                case "paper": console.log("TIE");
                    break;
                default: console.log("invalid choice");
            }
        } else if (computerChoice === "scissor") {
            switch (humanChoice) {
                case "rock": console.log("You won this round");
                humanScore++;
                    break;
                case "scissor": console.log("TIE");
                    break;
                case "paper": console.log("Computer wins this round");
                    computerScore++;
                    break;
                default: console.log("invalid choice");
            }
        }


    }

    function playGame(){
        getComputerChoice();
        getHumanChoice();
        playRound(humanChoice);
    }

    playGame();
    playGame();
    playGame();
    playGame();
    playGame();
    if(humanScore > computerScore){
        console.log(`Your score: ${humanScore} \n Computer Score: ${computerScore} \n You win`);
    }else if(computerScore > humanScore){
        console.log(`Your score: ${humanScore} \n Computer Score: ${computerScore} \n Computer wins`);        
    }else{
        console.log(`Your score: ${humanScore} \n Computer Score: ${computerScore} \n tie`);
    }

