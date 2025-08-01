const rows = 6;
const cols = 7;
let board = [];
let currentPlayer = 'red';

const createBoard = () => {
    board = Array(rows).fill(null).map(() => Array(cols).fill(null));
    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = '';
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = r;
            cell.dataset.col = c;
            gameBoard.appendChild(cell);
        }
    }
};

const dropPiece = (col) => {
    for (let r = rows - 1; r >= 0; r--) {
        if (!board[r][col]) {
            board[r][col] = currentPlayer;
            const cell = document.querySelector(`[data-row="${r}"][data-col="${col}"]`);
            cell.classList.add(currentPlayer);
            if (checkWin(r, col)) {
                setTimeout(() => alert(`${currentPlayer.toUpperCase()} wins!`), 10);
            }
            currentPlayer = currentPlayer === 'red' ? 'yellow' : 'red';
            return;
        }
    }
};

const checkWin = (row, col) => {
    const directions = [
        { r: 1, c: 0 },
        { r: 0, c: 1 },
        { r: 1, c: 1 },
        { r: 1, c: -1 }
    ];
    const inBounds = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;

    const countInDirection = (row, col, dr, dc) => {
        let count = 0;
        while (inBounds(row, col) && board[row][col] === currentPlayer) {
            count++;
            row += dr;
            col += dc;
        }
        return count;
    };

    for (const { r: dr, c: dc } of directions) {
        const count = 1 + countInDirection(row + dr, col + dc, dr, dc) +
                      countInDirection(row - dr, col - dc, -dr, -dc);
        if (count >= 4) return true;
    }
    return false;
};

const handleClick = (e) => {
    const col = e.target.dataset.col;
    dropPiece(Number(col));
};

const resetGame = () => {
    createBoard();
    currentPlayer = 'red';
};

document.getElementById('game-board').addEventListener('click', handleClick);
document.getElementById('reset-button').addEventListener('click', resetGame);

createBoard();
