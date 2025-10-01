const gameEl = document.getElementById("game");

let playerPos = { x: 0, y: 0 };

// Build the game board
function buildBoard() {
  for (let y = 0; y < tileMap01.height; y++) {
    for (let x = 0; x < tileMap01.width; x++) {
      let cellType = tileMap01.mapGrid[y][x][0];
      let cell = document.createElement("div");

      // Default is space
      cell.classList.add(Tiles.Space);

      if (cellType === "W") {
        cell.classList.add(Tiles.Wall);
      } else if (cellType === "G") {
        cell.classList.add(Tiles.Goal);
      } else if (cellType === "P") {
        cell.classList.add(Entities.Character);
        playerPos = { x, y };
      } else if (cellType === "B") {
        cell.classList.add(Entities.Block);
      }
      gameEl.appendChild(cell);
    }
  }
}

function getCell(x, y) {
  return gameEl.children[y * tileMap01.width + x];
}

function move(dx, dy) {
  let newX = playerPos.x + dx;
  let newY = playerPos.y + dy;
  let nextCell = getCell(newX, newY);

  if (nextCell.classList.contains(Tiles.Wall)) return; // stop at wall

  if (nextCell.classList.contains(Entities.Block) || nextCell.classList.contains(Entities.BlockDone)) {
    let beyondX = newX + dx;
    let beyondY = newY + dy;
    let beyondCell = getCell(beyondX, beyondY);

    if (
      beyondCell.classList.contains(Tiles.Wall) ||
      beyondCell.classList.contains(Entities.Block) ||
      beyondCell.classList.contains(Entities.BlockDone)
    ) {
      return; // blocked
    }

    // Move block
    if (beyondCell.classList.contains(Tiles.Goal)) {
      beyondCell.classList.add(Entities.BlockDone);
    } else {
      beyondCell.classList.add(Entities.Block);
    }

    // Clear old block
    nextCell.classList.remove(Entities.Block, Entities.BlockDone);
    if (tileMap01.mapGrid[newY][newX][0] === "G") {
      nextCell.classList.add(Tiles.Goal);
    } else {
      nextCell.classList.add(Tiles.Space);
    }
  }

  // Move player
  let currentCell = getCell(playerPos.x, playerPos.y);
  currentCell.classList.remove(Entities.Character);
  if (tileMap01.mapGrid[playerPos.y][playerPos.x][0] === "G") {
    currentCell.classList.add(Tiles.Goal);
  } else {
    currentCell.classList.add(Tiles.Space);
  }

  nextCell.classList.add(Entities.Character);
  playerPos = { x: newX, y: newY };

  checkWin();
}

function checkWin() {
  let blocks = gameEl.querySelectorAll("." + Entities.Block);
  if (blocks.length === 0) {
    setTimeout(() => alert("🎉 You win!"), 100);
  }
}

document.addEventListener("keydown", (e) => {
  e.preventDefault();
  if (e.key === "ArrowUp") move(0, -1);
  if (e.key === "ArrowDown") move(0, 1);
  if (e.key === "ArrowLeft") move(-1, 0);
  if (e.key === "ArrowRight") move(1, 0);
});

buildBoard();
