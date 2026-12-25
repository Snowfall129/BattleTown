const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let playerX = 100;
let playerY = 620;
const playerSize = 30;
const playerSpeed = 10;
let moingLeft = false;
let movingRight = false; 

let playerVelocityY = 0;
const gravity = 0.5;

let isGrounded = false;

function gameLoop()  {
    isGrounded = false;

    playerVelocityY += gravity;
    playerY += playerVelocityY;

    if (playerY + playerSize >= canvas.height - 4) {
        playerY = canvas.height - playerSize;
        playerVelocityY = 0;
        isGrounded = true;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "blue";
    ctx.fillRect(playerX, playerY, playerSize, playerSize);

    requestAnimationFrame(gameLoop);
}

function jump() {
    if (isGrounded) {
        playerVelocityY = -10;
        isGrounded = false; 
    }
}

function moveLeft() {
    playerX -= playerSpeed;
}

function moveRight() {
    playerX +=playerSpeed;
}

document.addEventListener("keydown", function(event) {
    if (event.code === "Space" || event.code === "KeyW" || event.code === "ArrowUp") {
        jump();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.code === "KeyA" || event.code === "ArrowLeft") {
        moveLeft();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.code === "KeyD" || event.code === "ArrowRight") {
        moveRight();
    }
});

gameLoop(); 