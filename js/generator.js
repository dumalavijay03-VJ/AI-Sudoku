// generator.js

// Fisher-Yates array shuffle
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Validity check
function isValid(board, row, col, num) {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num || board[i][col] === num) return false;
  }

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[startRow + r][startCol + c] === num) return false;
    }
  }
  return true;
}

// Step 1: Generate a fully solved random board
function fillBoard(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        const numbers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

        for (const num of numbers) {
          if (isValid(board, r, c, num)) {
            board[r][c] = num;
            if (fillBoard(board)) return true;
            board[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Step 2: Solution counter to guarantee uniqueness
// Stops searching early once more than 1 solution is detected
function countSolutions(board, count = { val: 0 }) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, r, c, num)) {
            board[r][c] = num;
            countSolutions(board, count);
            board[r][c] = 0;
            if (count.val >= 2) return count.val; // Early exit
          }
        }
        return count.val;
      }
    }
  }
  count.val++;
  return count.val;
}

// Step 3: Remove cells based on difficulty level
function generateSudoku(difficulty = "medium") {
  const removalTargets = {
    easy: 42,   // ~39 clues left
    medium: 49, // ~32 clues left
    hard: 54    // ~27 clues left
  };

  const targetRemovals = removalTargets[difficulty] || 48;

  // 1. Create a blank grid and populate a complete valid board
  const board = Array.from({ length: 9 }, () => Array(9).fill(0));
  fillBoard(board);

  // 2. Prepare a randomized list of all 81 cell coordinates
  const cellPositions = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      cellPositions.push([r, c]);
    }
  }
  const shuffledPositions = shuffle(cellPositions);

  // 3. Remove cells while enforcing a single unique solution
  let removedCount = 0;

  for (const [r, c] of shuffledPositions) {
    if (removedCount >= targetRemovals) break;

    const backup = board[r][c];
    board[r][c] = 0;

    // Check if the puzzle still has exactly one solution
    const boardCopy = board.map((row) => [...row]);
    const solutions = countSolutions(boardCopy, { val: 0 });

    if (solutions !== 1) {
      // Revert removal: removing this cell causes multiple solutions
      board[r][c] = backup;
    } else {
      removedCount++;
    }
  }

  return board;
}