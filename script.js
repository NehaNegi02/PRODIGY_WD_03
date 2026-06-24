let board = Array(9).fill('');
let current = 'X';
let active = true;
let scores = { X: 0, O: 0, Draw: 0 };

const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function play(i) {
  if (!active || board[i]) return;
  board[i] = current;

  const cell = document.querySelectorAll('.cell')[i];
  cell.textContent = current;
  cell.classList.add(current.toLowerCase());
  cell.disabled = true;

  const winner = checkWin();
  if (winner) {
    highlight(winner);
    scores[current]++;
    updateScores();
    setStatus(`🎉 Player <span class="${current.toLowerCase()}">${current}</span> wins!`);
    active = false;
  } else if (board.every(Boolean)) {
    scores.Draw++;
    updateScores();
    setStatus('🤝 It\'s a Draw!');
    active = false;
  } else {
    current = current === 'X' ? 'O' : 'X';
    setStatus(`Player <span class="${current.toLowerCase()}">${current}</span>'s turn`);
  }
}

function checkWin() {
  return wins.find(([a,b,c]) => board[a] && board[a] === board[b] && board[b] === board[c]);
}

function highlight(combo) {
  const cells = document.querySelectorAll('.cell');
  combo.forEach(i => cells[i].classList.add('win'));
}

function setStatus(msg) { document.getElementById('status').innerHTML = msg; }

function updateScores() {
  document.getElementById('scoreX').textContent    = scores.X;
  document.getElementById('scoreO').textContent    = scores.O;
  document.getElementById('scoreDraw').textContent = scores.Draw;
}

function resetGame() {
  board = Array(9).fill('');
  current = 'X'; active = true;
  document.querySelectorAll('.cell').forEach(c => {
    c.textContent = ''; c.className = 'cell'; c.disabled = false;
  });
  setStatus(`Player <span class="x">X</span>'s turn`);
}
