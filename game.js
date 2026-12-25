const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let playerX = 100;
let playerY = 620;
const playerSize = 30;
const playerSpeed = 7;
let movingLeft = false;
let movingRight = false;

const platforms = [
    { x: 250, y: 600, width: 180, height: 18 }
];

let playerVelocityY = 0;
const gravity = 0.6;

let isGrounded = false;

function gameLoop()  {
    isGrounded = false;

    const previousPlayerX = playerX;
    const previousPlayerY = playerY;

    playerVelocityY += gravity;
    playerY += playerVelocityY;

    for (const platform of platforms) {
        
        const overlapsX =
            playerX + playerSize > platform.x &&
            playerX < platform.x + platform.width;

        const overlapsY =
            playerY + playerSize > platform.y &&
            playerY < platform.y + platform.height;

        if ( 
            overlapsX && 
            playerVelocityY >= 0 &&
            previousPlayerY + playerSize <= platform.y &&
            playerY + playerSize >= platform.y
        ) {
            playerY = platform.y - playerSize;
            playerVelocityY = 0;
            isGrounded = true;
        }

        else if (
            overlapsX &&
            playerVelocityY < 0 &&
            previousPlayerY >= platform.y + platform.height &&
            playerY <= platform.y + platform.height
        ) {
            playerY = platform.y + platform.height;
            playerVelocityY = 0;
        }

        else if (
            overlapsY &&
            movingRight &&
            previousPlayerX + playerSize <= platform.x &&
            playerX + playerSize >= platform.x
        ) {
            playerX = platform.x - playerSize;
        }

        else if (
            overlapsY &&
            movingLeft  &&
            previousPlayerX >= platform.x + platform.width &&
            playerX <= platform.x + platform.width
        ) {
            playerX = platform.x + platform.width;
        }
    }

    if (playerY < 0) {
        playerY = 0;
        playerVelocityY = 0
    }

    if (playerY + playerSize >= canvas.height) {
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
    ctx.fillStyle = "white";
    ctx.fillRect(playerX, playerY, playerSize, playerSize);

    ctx.fillStyle = "#46517d";

    for (const platform of platforms) {
        ctx.fillRect( platform.x, platform.y, platform.width, platform.height );
    }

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
        jump(); 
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
});

gameLoop(); 

