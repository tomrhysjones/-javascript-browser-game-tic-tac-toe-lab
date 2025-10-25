
/*---------------------------- Variables (state) ----------------------------*/
let board = Array(9).fill('');   // 9 squares
let turn = 'X';                  // 'X' goes first
let winner = false;              // false until someone wins
let tie = false;                 // false until board is full without winner

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');        // NodeList of 9 squares
const messageEl = document.querySelector('#message');       // message <h2>
const boardEl   = document.querySelector('.board');         // ← for event bubbling (Step 6, Option 2)
const restartBtn = document.getElementById('restartButton');

console.log(squareEls);  // should log NodeList(9)
console.log(messageEl);  // should log the <h2 id="message">


/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left col
  [1, 4, 7], // mid col
  [2, 5, 8], // right col
  [0, 4, 8], // diag TL→BR
  [2, 4, 6]  // diag TR→BL
];

/*-------------------------------- Functions --------------------------------*/

function init() {
  console.log('init function called');
  board = Array(9).fill('');
  turn = 'X';
  winner = false;
  tie = false;
  render();
}

init();

function render() {
  console.log('render function called');
  updateBoard();
  updateMessage();
}

function updateBoard() {
  console.log('updateBoard function called');
  board.forEach((cell, index) => {
    if (squareEls[index]) squareEls[index].textContent = cell;
  });
}

function updateMessage() {
  console.log('updateMessage function called');
  messageEl.textContent = getMessage();
}

function getMessage() {
  // Game still in progress
  if (!winner && !tie) {
    return `Player ${turn}'s turn`;
  }
  // Tie
  if (!winner && tie) {
    return "It's a tie!";
  }
  // Someone won
  return `Congratulations Player ${turn}, you win!`;
}




function handleClick(e) {
  // 
  const sqr = e.target.closest('.sqr');
  if (!sqr || !boardEl.contains(sqr)) return;

  

  const squareIndex = Number(sqr.id);
  if (Number.isNaN(squareIndex)) return;

 
 
  if (board[squareIndex] !== '' || winner) return;

 
  placePiece(squareIndex);


  checkForWinner();


  checkForTie();


  switchPlayerTurn();

  
  render();
}


function placePiece(index) {
  board[index] = turn;
  console.log('board:', board); // 6.1b test log
}

function checkForWinner() {
  for (const [a, b, c] of winningCombos) {
    const first = board[a];
    if (first && first === board[b] && first === board[c]) {
      winner = true;
      return;
    }
  }
}

function checkForTie() {

  tie = !winner && board.every(cell => cell !== '');
}

function switchPlayerTurn() {
  if (!winner) {
    turn = turn === 'X' ? 'O' : 'X';
  }
}

/*----------------------------- Event Listeners -----------------------------*/

boardEl.addEventListener('click', handleClick);

// Optional restart button behavior
restartBtn?.addEventListener('click', init);














