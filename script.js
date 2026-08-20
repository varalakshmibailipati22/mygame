const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", cellClicked);
});

restartBtn.addEventListener("click", restartGame);


function cellClicked() {

    if (this.textContent !== "" || !gameActive) {
        return;
    }

    this.textContent = currentPlayer;

    checkWinner();
}


function checkWinner() {

    for (let condition of winningConditions) {

        const a = condition[0];
        const b = condition[1];
        const c = condition[2];

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        ) {

            statusText.textContent = "Player " + currentPlayer + " Wins! 🎉";

            gameActive = false;

            return;
        }
    }

    let isDraw = true;

    cells.forEach(cell => {
        if (cell.textContent === "") {
            isDraw = false;
        }
    });

    if (isDraw) {

        statusText.textContent = "It's a Draw! 🤝";

        gameActive = false;

        return;
    }

    changePlayer();
}


function changePlayer() {

    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    statusText.textContent = "Player " + currentPlayer + "'s Turn";
}


function restartGame() {

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}