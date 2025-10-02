const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = { x: 400, y: 550, width: 40, height: 20 };
let bullets = [];
let aliens = [];

function drawPlayer() {
  ctx.fillStyle = "lime";
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawBullets() {
  ctx.fillStyle = "red";
  bullets.forEach((b, i) => {
    b.y -= 5;
    ctx.fillRect(b.x, b.y, 5, 10);
    if (b.y < 0) bullets.splice(i, 1);
  });
}

function drawAliens() {
  ctx.fillStyle = "purple";
  aliens.forEach((a, i) => {
    a.y += 1;
    ctx.fillRect(a.x, a.y, 30, 30);
    if (a.y > canvas.height) aliens.splice(i, 1);
  });
}

function detectHits() {
  bullets.forEach((b, bi) => {
    aliens.forEach((a, ai) => {
      if (
        b.x < a.x + 30 &&
        b.x + 5 > a.x &&
        b.y < a.y + 30 &&
        b.y + 10 > a.y
      ) {
        aliens.splice(ai, 1);
        bullets.splice(bi, 1);
      }
    });
  });
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPlayer();
  drawBullets();
  drawAliens();
  detectHits();
  requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") player.x -= 10;
  if (e.key === "ArrowRight") player.x += 10;
  if (e.key === " ") bullets.push({ x: player.x + 17, y: player.y });
});

setInterval(() => {
  aliens.push({ x: Math.random() * 770, y: 0 });
}, 1000);

gameLoop();
let gameStarted = false;
let gameOver = false;
let score = 0;

function drawSplash() {
  ctx.fillStyle = "white";
  ctx.font = "30px Arial";
  ctx.fillText("Alien Blaster 3000", 250, 250);
  ctx.font = "20px Arial";
  ctx.fillText("Press Enter to Start", 280, 300);
}

function drawGameOver() {
  ctx.fillStyle = "red";
  ctx.font = "30px Arial";
  ctx.fillText("Game Over!", 300, 250);
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 340, 300);
  ctx.fillText("Press Enter to Restart", 270, 350);
}
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameStarted) {
    drawSplash();
    return requestAnimationFrame(gameLoop);
  }

  if (gameOver) {
    drawGameOver();
    return requestAnimationFrame(gameLoop);
  }

  drawPlayer();
  drawBullets();
  drawAliens();
  detectHits();
  requestAnimationFrame(gameLoop);
}
document.addEventListener("keydown", (e) => {
  if (!gameStarted && e.key === "Enter") {
    gameStarted = true;
  } else if (gameOver && e.key === "Enter") {
    location.reload(); // restart game
  }

  if (e.key === "ArrowLeft") player.x -= 10;
  if (e.key === "ArrowRight") player.x += 10;
  if (e.key === " ") bullets.push({ x: player.x + 17, y: player.y });
});
aliens.forEach((a) => {
  if (a.y > player.y) {
    gameOver = true;
  }
});
let laserSound = new Audio("laser.mp3");
document.addEventListener("keydown", (e) => {
  if (e.key === " ") {
    bullets.push({ x: player.x + 17, y: player.y });
    laserSound.play();
  }
});