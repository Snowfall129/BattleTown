const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const playerX = 100;
let playerY = 620;
const playerSize = 30;

let playerVelocityY = 0;
const gravity = 0.5;

function gameLoop()  {
    playerVelocityY += gravity;
    playerY += playerVelocityY;

    if (playerY + playerSize > canvas.height) {
        playerY = canvas.height - playerSize;
        playerVelocityY = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "blue";
    ctx.fillRect(playerX, playerY, playerSize, playerSize);

    requestAnimationFrame(gameLoop);
}

gameLoop(); 