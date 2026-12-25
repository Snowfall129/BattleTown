const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let playerX = 100;
let playerY = 620;
const playerSize = 30;
const playerSpeed = 7;
let movingLeft = false;
let movingRight = false; 

let playerVelocityY = 0;
const gravity = 1.1;

let isGrounded = false;

function gameLoop()  {
    isGrounded = false;

    playerVelocityY += gravity;
    playerY += playerVelocityY;

    if (playerY < 0) {
        playerY = 0;
        playerVelocityY = 0
    }

    if (playerY + playerSize >= canvas.height - 10) {
        playerY = canvas.height - playerSize;
        playerVelocityY = 0;
        isGrounded = true;
    }


    if (movingLeft) {
        playerX -= playerSpeed 
    }

    if (movingRight) {
        playerX += playerSpeed
    }

    if (playerX < 0) {
        playerX = 0;
    }

    if (playerX + playerSize > canvas.width) {
        playerX = canvas.width - playerSize;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "blue";
    ctx.fillRect(playerX, playerY, playerSize, playerSize);

    requestAnimationFrame(gameLoop);
}

function jump() {
    if (isGrounded) {
        playerVelocityY = -12;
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
        jump = true; 
    }
    if (event.code === "KeyA" || event.code === "ArrowLeft") {
        movingLeft = true;
    }
    if (event.code === "KeyD" || event.code === "ArrowRight") {
        movingRight = true;
    }
});

document.addEventListener("keyup", function(event) {
    if (event.code === "KeyA" || event.code === "ArrowLeft") {
        movingLeft = false;
    }
    
    if (event.code === "KeyD" || event.code === "ArrowRight") {
        movingRight = false;
    }

    if (event.code === "Space" || event.code === "KeyW" || event.code === "ArrowUp") {
        jump = false;
    }
});

gameLoop(); 

