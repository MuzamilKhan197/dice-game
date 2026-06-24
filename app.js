console.log("JS is running");

// ======================
// Variables
// ======================
let player1Turn = true;
let currentScore = 0;
let p1TotalScore = 0;
let p2TotalScore = 0;

// ======================
// Elements
// ======================
const player1 = document.querySelector(".player-1");
const player2 = document.querySelector(".player-2");

const dice = document.querySelector(".dice");
const diceImg = document.querySelector("img");

const currentScore1 = document.getElementById("current-1");
const currentScore2 = document.getElementById("current-2");

const totalScore1 = document.getElementById("score-1");
const totalScore2 = document.getElementById("score-2");

const player1Name = document.getElementById("name-1");
const player2Name = document.getElementById("name-2");

// ======================
// Set Player Names
// ======================
function setPlayerNames() {
    const name1 = prompt("Enter Player 1 Name") || "Player 1";
    const name2 = prompt("Enter Player 2 Name") || "Player 2";

    player1Name.textContent = name1;
    player2Name.textContent = name2;
}

// ======================
// Start Game
// ======================
player1.classList.add("active");
setPlayerNames();

// ======================
// Switch Player
// ======================
function switchPlayer() {
    currentScore = 0;

    player1Turn = !player1Turn;

    player1.classList.toggle("active");
    player2.classList.toggle("active");

    console.log(
        `Turn changed to ${player1Turn
            ? player1Name.textContent
            : player2Name.textContent
        }`
    );
}

// ======================
// Roll Dice
// ======================
function rollDiceHandler() {
    console.log("Button clicked");

    const randomNum = Math.floor(Math.random() * 6) + 1;
    console.log("Rolled:", randomNum);

    dice.classList.remove("hidden");
    diceImg.src = `./assets/${randomNum}.png`;

    // If dice = 1
    if (randomNum === 1) {
        currentScore = 0;

        if (player1Turn) {
            currentScore1.textContent = 0;
        } else {
            currentScore2.textContent = 0;
        }

        switchPlayer();
        return;
    }

    currentScore += randomNum;

    if (player1Turn) {
        currentScore1.textContent = currentScore;
    } else {
        currentScore2.textContent = currentScore;
    }
}

// ======================
// Hold Score
// ======================
function holdDiceHandler() {
    console.log("Hold clicked");

    if (player1Turn) {
        p1TotalScore += currentScore;

        totalScore1.textContent = p1TotalScore;
        currentScore1.textContent = 0;

        if (p1TotalScore >= 100) {
            alert(`🎉 ${player1Name.textContent} Wins!`);
            newGameHandler()
            return;
        }
    } else {
        p2TotalScore += currentScore;

        totalScore2.textContent = p2TotalScore;
        currentScore2.textContent = 0;

        if (p2TotalScore >= 100) {
            alert(`🎉 ${player2Name.textContent} Wins!`);
            newGameHandler()
            return;
        }
    }

    switchPlayer();
}

// ======================
// New Game
// ======================
function newGameHandler() {
    player1Turn = true;

    currentScore = 0;
    p1TotalScore = 0;
    p2TotalScore = 0;

    currentScore1.textContent = 0;
    currentScore2.textContent = 0;

    totalScore1.textContent = 0;
    totalScore2.textContent = 0;

    player1.classList.add("active");
    player2.classList.remove("active");

    dice.classList.add("hidden");

    setPlayerNames();

    console.log("Game Reset");
}
