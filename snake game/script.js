const board = document.querySelector(".board");

const startButton = document.querySelector(".start-btn");
const restartButton = document.querySelector(".restart-btn");

const modal = document.querySelector(".modal");
const startModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");

const highscoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const BLOCK_SIZE = 30;

const cols = Math.floor(board.clientWidth / BLOCK_SIZE);
const rows = Math.floor(board.clientHeight / BLOCK_SIZE);

const blocks = {};

let score = 0;
let highscore = Number(localStorage.getItem("highscore")) || 0;

highscoreElement.innerText = highscore;

let gameInterval = null;
let timerInterval = null;

let seconds = 0;

let direction = "right";

let snake = [{ x: 1, y: 3 }];

let food = generateFood();

createBoard();

function createBoard() {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const block = document.createElement("div");

      block.classList.add("block");

      board.appendChild(block);

      blocks[`${row}-${col}`] = block;
    }
  }
}

function generateFood() {
  return {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
}

function getNextHead() {
  const head = snake[0];

  const moves = {
    left: { x: head.x, y: head.y - 1 },
    right: { x: head.x, y: head.y + 1 },
    up: { x: head.x - 1, y: head.y },
    down: { x: head.x + 1, y: head.y },
  };

  return moves[direction];
}

function drawCell(x, y, className) {
  blocks[`${x}-${y}`]?.classList.add(className);
}

function clearCell(x, y, className) {
  blocks[`${x}-${y}`]?.classList.remove(className);
}

function updateGame() {
  const head = getNextHead();

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    gameOver();
    return;
  }

  snake.unshift(head);

  drawCell(head.x, head.y, "fill");

  if (head.x === food.x && head.y === food.y) {
    clearCell(food.x, food.y, "food");

    score += 10;

    scoreElement.innerText = score;

    if (score > highscore) {
      highscore = score;

      localStorage.setItem("highscore", highscore);

      highscoreElement.innerText = highscore;
    }

    food = generateFood();

    drawCell(food.x, food.y, "food");
  } else {
    const tail = snake.pop();

    clearCell(tail.x, tail.y, "fill");
  }
}

function startGame() {
  modal.style.display = "none";

  clearInterval(gameInterval);

  gameInterval = setInterval(updateGame, 200);

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    seconds++;

    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");

    const secs = String(seconds % 60).padStart(2, "0");

    timeElement.innerText = `${mins}:${secs}`;
  }, 1000);

  drawCell(food.x, food.y, "food");
}

function resetGame() {
  snake.forEach((segment) => {
    clearCell(segment.x, segment.y, "fill");
  });

  clearCell(food.x, food.y, "food");

  snake = [{ x: 1, y: 3 }];

  direction = "right";

  score = 0;
  seconds = 0;

  scoreElement.innerText = 0;
  timeElement.innerText = "00:00";

  food = generateFood();

  gameOverModal.style.display = "none";

  startGame();
}

function gameOver() {
  clearInterval(gameInterval);

  clearInterval(timerInterval);

  modal.style.display = "flex";

  startModal.style.display = "none";

  gameOverModal.style.display = "flex";
}

startButton.addEventListener("click", startGame);

restartButton.addEventListener("click", resetGame);

window.addEventListener("keydown", (event) => {
  const directions = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
  };

  if (directions[event.key]) {
    direction = directions[event.key];
  }
});
