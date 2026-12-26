// connect to html canvas

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// start position & settings 

let playerX = 100;
let playerY = 620;
const playerSize = 30;
const playerSpeed = 7;

// keeb pressing stats

let movingLeft = false;
let movingRight = false;

// platforms location & size

const platforms = [

    // first platform

    { x: 250, y: 610, width: 220, height: 18 },

    // second platform

    { x: 0, y: 520, width: 220, height: 18 },

    // third platform

    { x: 400, y: 460, width: 240, height: 18 },

    // fourth platform

    { x: 180, y: 385, width: 220, height: 18 },

    // fifth platform

    { x: 400, y: 235, width: 240, height: 18 },

    // sixth platform

    { x: 700, y: 160, width: 180, height: 18 },

    // seventh platform

    { x: 420, y: 28535, width: 200, height: 18 }

];

// gravity and vertical movement

let playerVelocityY = 0;
const gravity = 0.6;

// on ground yes or no ?? check

let isGrounded = false;

// things that happen over and over in the game ( gameloop ) you see

function gameLoop()  {

    // reset if on ground or not

    isGrounded = false;

    // previous position save

    const previousPlayerX = playerX;
    const previousPlayerY = playerY;

    // gravity and vertical movement

    playerVelocityY += gravity;
    playerY += playerVelocityY;

    // horizontal movement

    if (movingLeft) {
        playerX -= playerSpeed 
    }

    if (movingRight) {
        playerX += playerSpeed
    }

    // platform interaction

    for (const platform of platforms) {

        // check for horizontal overlap
        
        const overlapsX =
            playerX + playerSize > platform.x &&
            playerX < platform.x + platform.width;

        // check for vertical overlap

        const overlapsY =
            playerY + playerSize > platform.y &&
            playerY < platform.y + platform.height;

        // landing on top of the platform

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

        // hitting  bottom of platform

        else if (
            overlapsX &&
            playerVelocityY < 0 &&
            previousPlayerY >= platform.y + platform.height &&
            playerY <= platform.y + platform.height
        ) {
            playerY = platform.y + platform.height;
            playerVelocityY = 0;
        }

        // hitting left of platform

        else if (
            overlapsY &&
            movingRight &&
            previousPlayerX + playerSize <= platform.x &&
            playerX + playerSize >= platform.x
        ) {
            playerX = platform.x - playerSize;
        }

        // hitting right of platform

        else if (
            overlapsY &&
            movingLeft  &&
            previousPlayerX >= platform.x + platform.width &&
            playerX <= platform.x + platform.width
        ) {
            playerX = platform.x + platform.width;
        }
    }

    // keep player inside top & bottom of canvas

    if (playerY < 0) {
        playerY = 0;
        playerVelocityY = 0
    }

    if (playerY + playerSize >= canvas.height) {
        playerY = canvas.height - playerSize;
        playerVelocityY = 0;
        isGrounded = true;
    }

    // keep player inside left & right of canvas

    if (playerX < 0) {
        playerX = 0;
    }

    if (playerX + playerSize > canvas.width) {
        playerX = canvas.width - playerSize;
    }

    // clear previous frame

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // draw player

    ctx.fillStyle = "white";
    ctx.fillRect(playerX, playerY, playerSize, playerSize);

    // draw platform

    ctx.fillStyle = "#46517d";

    for (const platform of platforms) {
        ctx.fillRect( platform.x, platform.y, platform.width, platform.height );
    }

    // continue game loop on next frame

    requestAnimationFrame(gameLoop);
}

// jump function when player on ground

function jump() {
    if (isGrounded) {
        playerVelocityY = -12;
        isGrounded = false;
    }
}

// move left function 

function moveLeft() {
    playerX -= playerSpeed;
}

// move right function

function moveRight() {
    playerX +=playerSpeed;
}

// keeb input when pressed

document.addEventListener("keydown", function(event) {

    // jump  keys

    if (event.code === "Space" || event.code === "KeyW" || event.code === "ArrowUp") {
        jump(); 
    }

    // left movement keys

    if (event.code === "KeyA" || event.code === "ArrowLeft") {
        movingLeft = true;
    }

    // right movement keys

    if (event.code === "KeyD" || event.code === "ArrowRight") {
        movingRight = true;
    }
});


// keeb input when released

document.addEventListener("keyup", function(event) {

    // stop moving left

    if (event.code === "KeyA" || event.code === "ArrowLeft") {
        movingLeft = false;
    }
    
    // stop moving right

    if (event.code === "KeyD" || event.code === "ArrowRight") {
        movingRight = false;
    }
});

// start game :)

gameLoop(); 

