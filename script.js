function isDraw() {
    // Returns true if all fields are filled and there is no winner
    return fields.every(f => f !== null) && !checkWin();
}
const circle = 'circle-svg';
const cross = 'cross-svg';
const circleSVG = `<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" stroke="#00e676" stroke-width="6" fill="none"/></svg>`;
const crossSVG = `<svg width="60" height="60" viewBox="0 0 60 60"><line x1="15" y1="15" x2="45" y2="45" stroke="#ff1744" stroke-width="6"/><line x1="45" y1="15" x2="15" y2="45" stroke="#ff1744" stroke-width="6"/></svg>`;


let currentPlayer = circle;
let fields = Array(9).fill(null);
let playerNames = { [circle]: 'Player 1', [cross]: 'Player 2' };
let gameStarted = false;


function render() {
    let html = '<table>';
    for (let i = 0; i < 9; i++) {
        if (i % 3 === 0) html += '<tr>';
        html += '<td ' + (gameStarted ? 'onclick="addSymbol(' + i + ')"' : '') + '>';
        if (fields[i] === circle) {
            html += circleSVG;
        } else if (fields[i] === cross) {
            html += crossSVG;
        }
        html += '</td>';
        if (i % 3 === 2) html += '</tr>';
    }
    html += '</table>';
    document.getElementById('content').innerHTML = html;
}



function addSymbol(index) {
    if (!gameStarted) return;
    if (fields[index] !== null) return;
    fields[index] = currentPlayer;
    render();
    if (handleWinOrDraw()) return;
    switchPlayer();
}

function handleWinOrDraw() {
    if (checkWin() === currentPlayer) {
        showWinMessage(playerNames[currentPlayer] + ' wins!');
        return true;
    }
    if (isDraw()) {
        showWinMessage("It's a draw! No more moves possible.");
        return true;
    }
    return false;
}

function switchPlayer() {
    currentPlayer = currentPlayer === circle ? cross : circle;
}

function showWinMessage(msg) {
    document.getElementById('content').innerHTML = '<div class="win-message">' + msg + '</div>';
    document.getElementById('restartBtn').style.display = '';
    gameStarted = false;
}

function startGame() {
    let name1 = prompt('Enter name for Player 1 (O):', 'Player 1');
    let name2 = prompt('Enter name for Player 2 (X):', 'Player 2');
    playerNames = { [circle]: name1 || 'Player 1', [cross]: name2 || 'Player 2' };
    fields = Array(9).fill(null);
    currentPlayer = circle;
    gameStarted = true;
    render();
    document.getElementById('restartBtn').style.display = '';
}

function restartGame() {
    fields = Array(9).fill(null);
    currentPlayer = circle;
    gameStarted = true;
    render();
    document.getElementById('restartBtn').style.display = '';
}


function init() {
    render();
}

function checkWin() {
    const winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let condition of winConditions) {
        if (fields[condition[0]] !== null &&
            fields[condition[0]] === fields[condition[1]] &&
            fields[condition[1]] === fields[condition[2]]) {
            return fields[condition[0]];
        }
    }
    return null;
}
