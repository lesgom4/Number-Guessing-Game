
let answer = Math.floor(Math.random() * 99) + 1;
let playerInput = 0;
let triesLeft = 7;

let gamesWonCount = 0;
let gamesLostCount = 0;
let guesses = [];
let gameOver = false;

const winMessage = "Congratulations! You guessed it!";

let guessMessage = document.querySelector("#guessMessage");
let guessInput = document.querySelector("#guessInput");
let guessButton = document.querySelector("#guessButton");
let resetButton = document.querySelector("#resetButton");
let guessList = document.querySelector("#guessList");
let triesMessage = document.querySelector("#triesMessage");
let gamesWon = document.querySelector("#gamesWon");
let gamesLost = document.querySelector("#gamesLost");

function showWin()
{
    guessMessage.textContent = winMessage;
    guessMessage.style.color = "green";

    gamesWonCount++;
    gamesWon.textContent = "Games Won: " + gamesWonCount;

    endGame();
}

function endGame()
{
    gameOver = true;

    guessButton.style.display = "none";
    resetButton.style.display = "inline-block";
}

guessButton.addEventListener('click', function ()
{
    if (gameOver)
    {
        return;
    }

    playerInput = +guessInput.value;

    if (playerInput < 1 || playerInput > 99 || guessInput.value === "")
    {
        guessMessage.textContent = "Please enter a number between 1 and 99.";
        guessMessage.style.color = "red";
        return;
    }

    triesLeft--;

    guesses.push(playerInput);

    guessList.textContent = "Previous guesses: " + guesses.join(", ");

    triesMessage.textContent = "You have " + triesLeft + " tries remaining.";

    if (playerInput === answer)
    {
        showWin();
    }

    else if (playerInput > answer)
    {
        guessMessage.textContent = "Your guess is too high!";
        guessMessage.style.color = "red";
    }

    else
    {
        guessMessage.textContent = "Your guess is too low!";
        guessMessage.style.color = "red";
    }

    if (triesLeft === 0 && playerInput !== answer)
    {
        guessMessage.textContent = "You Lost! The number was " + answer;
        guessMessage.style.color = "red";

        gamesLostCount++;
        gamesLost.textContent = "Games Lost: " + gamesLostCount;

        endGame();
    }
});

resetButton.addEventListener('click', function ()
{
    answer = Math.floor(Math.random() * 99) + 1;

    triesLeft = 7;
    guesses = [];
    gameOver = false;

    guessInput.value = "";

    guessMessage.textContent = "Make your first guess!";
    guessMessage.style.color = "black";

    guessList.textContent = "Previous guesses: ";

    triesMessage.textContent = "You have 7 tries remaining.";

    guessButton.style.display = "inline-block";
    resetButton.style.display = "none";
});
