const pass = document.querySelectorAll(".box");
const statusText = document.querySelector("#status");
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
const userTurn = "X";
const computerTurnValue = "O"; // Renamed to avoid confusion with the function

const winnerConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const cellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (board[cellIndex] !== "" || !gameActive) return;

    updateCell(clickedCell, cellIndex, userTurn);

    if (!checkResult(userTurn) && gameActive) {
        statusText.innerText = "Computer is thinking...";
        // Call computerMove function, not the 'O' string
        setTimeout(computerMove, 500); 
    }
}

function updateCell(cell, index, player) {
    board[index] = player;
    cell.innerText = player; // Changed 'box' to 'cell'
    cell.classList.add('taken');
}

function computerMove() {
    if (!gameActive) return;

    let availableMoves = board.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
    
    if (availableMoves.length > 0) {
        const randomIndex = availableMoves[Math.floor(Math.random() * availableMoves.length)];
        const targetCell = document.querySelector(`[data-index="${randomIndex}"]`);
        
        updateCell(targetCell, randomIndex, computerTurnValue);
        checkResult(computerTurnValue);
        
        if (gameActive) {
            statusText.innerText = "User's Turn (X)";
        }
    }
}

function checkResult(player) {
    let roundWon = false;

    // Fixed naming: winnerConditions
    for (let i = 0; i < winnerConditions.length; i++) {
        const [a, b, c] = winnerConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.innerText = player === userTurn ? "You Win!" : "Computer Wins!";
        gameActive = false;
        return true;
    }

    if (!board.includes("")) {
        statusText.innerText = "It's a Draw!";
        gameActive = false;
        return true;
    }
    return false;
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.innerText = "User's Turn (X)";
    pass.forEach(box => {
        box.innerText = "";
        box.classList.remove('taken');
    });
}

// Add event listeners to each box
pass.forEach(box => box.addEventListener('click', handleCellClick));