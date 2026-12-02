const defaultPuzzle = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

let initialGrid = JSON.parse(JSON.stringify(defaultPuzzle));

function createBoard() {
  boardEl.innerHTML = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 1;
      input.classList.add("cell");
      input.dataset.row = r;
      input.dataset.col = c;

      if (r === 2 || r === 5) {
        input.classList.add("cell-row-bottom");
      }

      const val = initialGrid[r][c];
      if (val !== 0) {
        input.value = val;
        input.readOnly = true;
        input.classList.add("initial");
      }

      input.addEventListener("input", (e) => {
        const cleaned = e.target.value.replace(/[^1-9]/g, "");
        e.target.value = cleaned;
        e.target.classList.remove("error");
        statusEl.textContent = "";
      });

      boardEl.appendChild(input);
    }
  }
}

function getGridFromDOM() {
  const cells = document.querySelectorAll(".cell");
  const grid = Array.from({ length: 9 }, () => Array(9).fill(0));
  cells.forEach((cell) => {
    const r = parseInt(cell.dataset.row, 10);
    const c = parseInt(cell.dataset.col, 10);
    grid[r][c] = cell.value ? parseInt(cell.value, 10) : 0;
  });
  return grid;
}

function setGridToDOM(grid) {
  const cells = document.querySelectorAll(".cell");
  cells.forEach((cell) => {
    const r = parseInt(cell.dataset.row, 10);
    const c = parseInt(cell.dataset.col, 10);
    cell.value = grid[r][c] !== 0 ? grid[r][c] : "";
  });
}

document.getElementById("btn-solve").addEventListener("click", () => {
  const grid = JSON.parse(JSON.stringify(initialGrid));
  if (solveSudoku(grid)) {
    setGridToDOM(grid);
    statusEl.textContent = "Puzzle Solved!";
    statusEl.style.color = "#16a34a";
  } else {
    statusEl.textContent = "No solution found.";
    statusEl.style.color = "#dc2626";
  }
});

document.getElementById("btn-validate").addEventListener("click", () => {
  const currentGrid = getGridFromDOM();
  const isValid = checkBoardValidity(currentGrid);

  const isFull = currentGrid.every((row) => row.every((val) => val !== 0));

  if (!isValid) {
    statusEl.textContent = "Conflicts detected on the board!";
    statusEl.style.color = "#dc2626";
  } else if (isFull) {
    statusEl.textContent = "Congratulations! Board completed correctly.";
    statusEl.style.color = "#16a34a";
  } else {
    statusEl.textContent = "Looking good so far, no conflicts.";
    statusEl.style.color = "#2563eb";
  }
});

document.getElementById("btn-clear").addEventListener("click", () => {
  const cells = document.querySelectorAll(".cell:not(.initial)");
  cells.forEach((cell) => {
    cell.value = "";
    cell.classList.remove("error");
  });
  statusEl.textContent = "Board reset to initial clues.";
  statusEl.style.color = "#475569";
});

document.getElementById("btn-new").addEventListener("click", () => {
  initialGrid = JSON.parse(JSON.stringify(defaultPuzzle));
  createBoard();
  statusEl.textContent = "New game ready.";
  statusEl.style.color = "#475569";
});

createBoard();