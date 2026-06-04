let computerScore = 0;
let humanScore = 0;

function getComputerChoice(){
    let computerChoice = Math.floor(Math.random() * 3) 
    if (computerChoice === 0){
        computerChoice = "rock"
    }
    else if (computerChoice === 1){
        computerChoice = "paper"
    }
    else{
        computerChoice = "scissors"
    }
    return computerChoice
}

function getHumanChoice(){
    const humanChoice = prompt("Choose Rock, Paper or Scissors").toLowerCase()

    if (humanChoice !== "rock" && humanChoice !== "paper" && humanChoice !== "scissors" ){
        return "please select a valid option"
}
    return humanChoice
}

function playRound(humanSelection, computerSelection ){

    if (humanSelection === "rock" && computerSelection === "rock"){
        return "It's a tie!"
    }
    else if (humanSelection === "rock" && computerSelection === "paper"){
        computerScore += 1
        return "Computer Wins!"
    }
    else if (humanSelection === "rock" && computerSelection === "scissors"){
        humanScore += 1
        return "You win!"
    }
    else if (humanSelection === "paper" && computerSelection === "paper"){
        return "It's a tie!"
    }
    else if (humanSelection === "paper" && computerSelection === "rock"){
        humanScore += 1
        return "You win!"
    }
    else if (humanSelection === "paper" && computerSelection === "scissors"){
        computerScore += 1
        return "Computer Wins!"
    }
    else if (humanSelection === "scissors" && computerSelection === "scissors"){
        return "It's a tie!"
    }
    else if (humanSelection === "scissors" && computerSelection === "paper"){
        humanScore += 1
        return "You win!"
    }
    else if (humanSelection === "scissors" && computerSelection === "rock"){
        computerScore += 1
        return "Computer Wins!"
    }

}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
playRound(humanSelection, computerSelection);
playRound(humanSelection, computerSelection);
playRound(humanSelection, computerSelection);
playRound(humanSelection, computerSelection);


console.log(`Score: You ${humanScore} - Computer ${computerScore}`);