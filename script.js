const options = ["rock", "paper", "scissors"];

function getComputerResult(){
    return options[Math.floor(Math.random() * options.length)]
}

function hasPlayerWonTheRound(playerChoice, computerChoice){
    if (playerChoice === "rock" && computerChoice === "scissors"){
        return true
    }
    else if (playerChoice === "scissors" && computerChoice === "paper"){
        return true
    }
    else if (playerChoice === "paper" && computerChoice === "rock"){
        return true
    }
    else{
        return false
    }
}

let playerScore = 0;
let computerScore = 0;

function getRoundResults(userOption) {
  const computerResult = getComputerResult();

  if (hasPlayerWonTheRound(userOption, computerResult)) {
    playerScore++;
    return `Player wins! ${userOption} beats ${computerResult}`;
  } else if (computerResult === userOption) {
    return `It's a tie! Both chose ${userOption}`;
  } else {
    computerScore++;
    return `Computer wins! ${computerResult} beats ${userOption}`;
  }
}

let playerText = document.getElementById("player-score");
let computerText = document.getElementById("computer-score");
let roundResultsMsg = document.getElementById("results-msg");
let winnerMsgElement = document.getElementById("winner-msg");
const optionsContainer = document.querySelector(".options-container");
const resetGameBtn = document.getElementById("reset-game-btn");

function revealResults(userOption){
    roundResultsMsg.innerText = getRoundResults(userOption);
    computerText.textContent = computerScore;
    playerText.textContent = playerScore;
    
    if (playerScore === 5){
        winnerMsgElement.textContent = "Player has won the game!";
        resetGameBtn.style.display = "block";
        optionsContainer.style.display = "none";
    }
    else if (computerScore === 5){
        winnerMsgElement.textContent = "Computer has won the game!";
        resetGameBtn.style.display = "block";
        optionsContainer.style.display = "none";
    }

}

const rockBtn = document.getElementById("rock-btn");
const paperBtn = document.getElementById("paper-btn");
const scissorsBtn = document.getElementById("scissors-btn");


rockBtn.addEventListener("click", ()=> {
    revealResults("rock")
}
);

paperBtn.addEventListener("click",  ()=> {
     revealResults("paper")
}
);

scissorsBtn.addEventListener("click",  ()=> {
    revealResults("scissors")
}
);

function resetGame(){
  playerScore = 0;
  computerScore = 0;
  playerText.textContent = playerScore;
  computerText.textContent = computerScore;
  optionsContainer.style.display = "flex";
  winnerMsgElement.textContent = ""
  roundResultsMsg.textContent = ""

  resetGameBtn.style.display = "none"
}
resetGameBtn.addEventListener("click", resetGame);