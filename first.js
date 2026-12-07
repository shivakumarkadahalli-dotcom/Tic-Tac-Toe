const boxes = document.querySelectorAll(".box");
const reset = document.querySelector("#reset");
const newGameButton = document.querySelector("#new");
const messageContainer = document.querySelector(".msgr");
const message = document.querySelector("#msg");
const resultCopy = document.querySelector("#result-copy");
const turnText = document.querySelector("#turn-text");
const turnSymbol = document.querySelector("#turn-symbol");
const turnPulse = document.querySelector(".turn-pulse");

let currentPlayer = "O";
let gameOver = false;

const winningPatterns = [
    [0, 1, 2], [0, 3, 6], [0, 4, 8],
    [1, 4, 7], [2, 5, 8], [2, 4, 6],
    [3, 4, 5], [6, 7, 8],
];

const updateTurn = () => {
    const isXTurn = currentPlayer === "X";
    turnSymbol.textContent = currentPlayer;
    turnSymbol.classList.toggle("is-x", isXTurn);
    turnPulse.classList.toggle("is-x", isXTurn);
    turnText.textContent = `Player ${currentPlayer}'s turn`;
};

const resetGame = () => {
    currentPlayer = "O";
    gameOver = false;
    boxes.forEach((box, index) => {
        box.disabled = false;
        box.textContent = "";
        box.classList.remove("x", "o", "winning");
        box.setAttribute("aria-label", `Cell ${index + 1}, empty`);
    });
    messageContainer.classList.add("hide");
    updateTurn();
};

const finishGame = (winner, pattern) => {
    gameOver = true;
    pattern.forEach((index) => boxes[index].classList.add("winning"));
    message.textContent = winner ? `Player ${winner} wins!` : "It’s a draw!";
    resultCopy.textContent = winner ? "Nicely played. Ready for a rematch?" : "A close match. Give it another go?";
    turnText.textContent = winner ? `Player ${winner} takes the match` : "The match ended in a draw";
    messageContainer.classList.remove("hide");
    newGameButton.focus();
};

const checkWinner = () => {
    for (const pattern of winningPatterns) {
        const [first, second, third] = pattern;
        if (boxes[first].textContent && boxes[first].textContent === boxes[second].textContent && boxes[second].textContent === boxes[third].textContent) {
            finishGame(currentPlayer, pattern);
            return;
        }
    }

    if ([...boxes].every((box) => box.textContent !== "")) {
        finishGame(null, []);
        return;
    }

    currentPlayer = currentPlayer === "O" ? "X" : "O";
    updateTurn();
};

boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        if (gameOver || box.disabled) return;

        box.textContent = currentPlayer;
        box.classList.add(currentPlayer.toLowerCase());
        box.disabled = true;
        box.setAttribute("aria-label", `Cell ${index + 1}, ${currentPlayer}`);
        checkWinner();
    });
});

newGameButton.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);
