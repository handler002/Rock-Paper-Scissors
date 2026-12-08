function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3) + 1;
  if (randomNumber === 1) {
    return "rock";
  } else if (randomNumber === 2) {
    return "paper";
  } else if (randomNumber === 3) {
    return "scissors";
  }
}

function getHumanChoice() {
  let humanInput = prompt("Rock, Paper, Scissors: ");
  humanInput = humanInput.toLowerCase();
  return humanInput;
}

function playGame() {
  console.log("You are playing Rock, Paper and Scissor Game");
  console.log("---------------------------------------------");

  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log(`Tie!!, as you both choose ${humanChoice}.`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore += 1;
      console.log(`You win!! ${humanChoice} beats ${computerChoice}.`);
    } else {
      computerScore += 1;
      console.log(`You lose!! ${computerChoice} beats ${humanChoice}.`);
    }
  }

  for (let i = 1; i <= 5; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }
  console.log("---------------------------------------------");
  console.log(`Your Score: ${humanScore}.`);
  console.log(`Computer Score: ${computerScore}.`);

  console.log("---------------------------------------------");

  if (humanScore > computerScore) {
    console.log(`You win the game.`);
  } else if (humanScore < computerScore) {
    console.log(`You lose the game.`);
  } else {
    console.log("Tie");
  }
}

playGame();
