// connect to html canvas

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// start level & portal settings

let currentLevel = 1;

// start position & settings 

let playerX = 100;
let playerY = 620;

// size and hitbox
const playerSize = 30;
const hitboxWidth = 20;
const hitboxHeight = 4;
const hitboxOffsetX = 3;
const hitboxOffsetY = 21;

// player stats and settings

const playerImage = new Image(); 
playerImage.src = "./New Piskel-1.png (1).png"; 
const playerSpeed = 7;

const jumpFrames = [];

// bottom alignment for jump frames

const jumpFrameBottoms = [
    29, 28, 26, 24, 26, 
    27, 28, 29, 29, 29
];

// some padding ig

const jumpFrameTopAfterAlignment = [
    6, 5, 5, 6, 6, 
    6, 6, 6, 7, 6
];

// left and right animation

const leftRunFrames = [];
const rightRunFrames = [];

for (let i = 1; i <=7; i++) {

    const leftFrame = new Image();
    leftFrame.src = `./left ${i}.png`;
    leftRunFrames.push(leftFrame);

    const rightFrame = new Image();
    rightFrame.src = `./right ${i}.png`;
    rightRunFrames.push(rightFrame);
}

for (let i = 2; i <= 11; i++) {
    const frame = new Image();
    frame.src = `./New Piskel-${i}.png.png`;
    jumpFrames.push(frame);
}

// screens n stuff

const winImage = new Image();
winImage.src = "./you win.png";

const gameOverImage = new Image();
gameOverImage.src = "./game over.png";

const respawnImage = new Image();
respawnImage.src = "./press r to respawn.png";

// title screen stuff

const titleImage = new Image();
titleImage.src = "./title jump.png";

const playImage = new Image();
playImage.src = "./play.png";

const leaveImage = new Image();
leaveImage.src = "./leave.png"

// title screen button

const playButton = {
    x: 410,
    y: 370, 
    width: 180,
    height: 48
};

const leaveButton = {
    x: 410, 
    y: 435, 
    width: 180, 
    height: 48
};

// jump 

let isJumping = false;
let jumpFrameIndex = 0;
let jumpFrameTimer = 0;

// hearts n health

let playerHealth = 3;
const maxHealth = 3

// health square under canvas

const healthDisplay = document.createElement("div");

healthDisplay.className = "hearts";
healthDisplay.style.display = "flex"
healthDisplay.style.justifyContent = "flex-start";
healthDisplay.style.alignItems = "center";
healthDisplay.style.alignSelf = "stretch";
healthDisplay.style.gap = "3px";
healthDisplay.style.width = "100%"

canvas.style.display = "block";
canvas.style.marginBottom = "0";

healthDisplay.style.margin = "3px auto 0";

for (let i = 0; i < maxHealth; i++) {
    const square = document.createElement("div");

    square.style.width = "8px";
    square.style.height = "8px";
    square.style.border = "1px solid white";
    square.style.boxSizing = "border-box";

    healthDisplay.appendChild(square);
}

// screen res display

const screenSizeDisplay = document.createElement("div");

screenSizeDisplay.style.display = "flex";
screenSizeDisplay.style.alignItems = "center";
screenSizeDisplay.style.gap = "1px";
screenSizeDisplay.style.marginLeft = "auto";

const screenSizeImages = {
    "0": "zero.png",
    "1": "one.png",
    "2": "two.png",
    "3": "three.png",
    "4": "four.png",
    "5": "five.png",
    "6": "six.png",
    "7": "seven.png",
    "8": "eight.png",
    "9": "nine.png",
    "x": "times.png"
};

// update display res

function updateScreenSize() {
    
    screenSizeDisplay.replaceChildren();

    const resolution =
    `${window.innerWidth}x${window.innerHeight}`;

    for (const character of resolution) {

        const digit = document.createElement("img");

        digit.src  = "./" + screenSizeImages[character];

        digit.style.width = "14px";
        digit.style.height = "18px";
        digit.style.imageRendering = "pixelated";

        screenSizeDisplay.appendChild(digit);
    }
}

updateScreenSize();

window.addEventListener("resize", updateScreenSize);

// footer under canvas

const gameFooter = document.createElement("div");

gameFooter.style.display = "flex";
gameFooter.style.justifyContent = "space-between";
gameFooter.style.alignItems = "center";
gameFooter.style.width = "100%";
gameFooter.style.marginTop = "3px";

// keep hearts on left

healthDisplay.style.width = "auto";
healthDisplay.style.margin = "0";
healthDisplay.style.alignSelf = "auto";

// both in footer

gameFooter.appendChild(healthDisplay);
gameFooter.appendChild(screenSizeDisplay);

canvas.insertAdjacentElement("afterend", gameFooter);

// hide hearts till game starts
healthDisplay.style.display = "none";

// update health

function updateHealthDisplay () {
    for (let i = 0; i < maxHealth; i ++) {
        healthDisplay.children[i].style.backgroundColor = 
        i < playerHealth ? "white"  : "transparent";
    }
}

updateHealthDisplay();

// game aint over, boss

let gameWon = false;
let gameOver = false;
let titleScreen = true;

// keeb pressing stats

let movingLeft = false;
let movingRight = false;

// turret pellet

let pellets = [];
let lastShotTime = Date.now();

// platforms location & size

// that one update code line once again

const platforms = [

    // first platform

    { x: 400, y: 615, width: 270, height: 18 },

    // second platform

    { x: 125, y: 530, width: 260, height: 18 },

    // third platform

    { x: 570, y: 450, width: 430, height: 18 },

    // fourth platform

    { x: 390, y: 350, width: 180, height: 18 },

    // fifth platform

    { x: 0, y: 300, width: 345, height: 18 },

    // sixth platform 

    { x: 350, y: 210, width: 230, height: 18 },

    // seventh platform

    { x: 670, y: 160, width: 230, height: 18 },

    // eighth platform

    { x: 410, y: 85, width: 180, height: 18 }

];

// active platforms

let activePlatforms = platforms;

// level 2 platforms

const level2Platforms = [

    // first platform

    { x: 50, y: 615, width: 200, height: 18 },

    // second platform

    { x: 350, y: 530, width: 200, height: 18 },

    // third platform

    { x: 650, y: 450, width: 350, height: 18 },

    // fourth platform

    { x: 650, y: 350, width: 350, height: 18 },

    // fifth platform 

    { x: 400, y: 250, width: 260, height: 18 },

    // sixth platform

    { x: 120, y: 170, width: 250, height: 18 },

    // seventh platform

    { x: 410, y: 85, width: 180, height: 18 },

    // obstacle platform

    { x: 80, y: 430, width: 250, height: 18 }

];

const level3Platforms = [

    // first platform

    { x: 50, y: 615, width: 170, height: 18 },

    // second platform

    { x: 330, y: 550, width: 140, height: 18 },

    // third platform

    { x: 650, y: 475, width: 160, height: 18 },

    // fourth platform

    { x: 430, y: 390, width: 130, height: 18 },

    // fifth platform 

    { x: 120, y: 315, width: 150, height: 18 },

    // sixth platform

    { x: 380, y: 235, width: 170, height: 18 },

    // seventh platform

    { x: 700, y: 155, width: 150, height: 18 },

    // eighth platform

    { x: 430, y: 85, width: 180, height: 18 }

]

// level 2 turret

const turret = { x: 180, y: 385, width: 30, height: 30 };

// level exit portal

const portal = {
    x: 480,
    y: 45,
    width: 40,
    height: 40
};

// gravity and vertical movement

let playerVelocityY = 0;
const gravity = 0.6;

// on ground yes or no ?? check

let isGrounded = false;

// run animation settings

let runAnimationDirection = "right";
let runAnimationPhase = "idle";
let runAnimationFrame = 0;
let runAnimationTimer = 0;

const runAnimationFrameDelay = 6;

// 67 update running animation

function updateRunAnimation() {

    const requestedDirection = 
    movingLeft && !movingRight ? "left" :
    movingRight && !movingLeft ? "right" : null;

    // no running while jump

    if (isJumping || !isGrounded) {

        runAnimationPhase = "idle";
        runAnimationFrame = 0;
        runAnimationTimer = 0;

        return;
    }

    // player is run
    if (requestedDirection) {
        if(
            runAnimationDirection !== requestedDirection ||
            runAnimationPhase === "idle" ||
            runAnimationPhase === "stop"
        ) {
            runAnimationDirection = requestedDirection;
            runAnimationPhase = "start";
            runAnimationFrame = 0;
            runAnimationTimer = 0;

            return;
        }

        runAnimationTimer++;

        if (runAnimationTimer >= runAnimationFrameDelay) {

            runAnimationTimer = 0;

            // next frame 1 --> 2

            if (runAnimationPhase === "start") {
                runAnimationPhase = "loop";
                runAnimationFrame = 1;
            }

            // loop frames 2-6

            else if (runAnimationPhase === "loop") {

                runAnimationFrame++;

                if (runAnimationFrame > 5) {
                    runAnimationFrame = 1;
                }
            }
        }

        return;
    }

    // player stop running

    if(
        runAnimationPhase === "start" ||
        runAnimationPhase === "loop"
    ) {
        runAnimationPhase = "stop";
        runAnimationFrame = 0;
        runAnimationTimer = 0;
    }

    // frame 7

    else if (runAnimationPhase === "stop") {

        runAnimationTimer++

        if (runAnimationTimer >= runAnimationFrameDelay) {
            runAnimationPhase = "idle";
            runAnimationFrame = 0;
            runAnimationTimer = 0;
        }
    }
}

// things that happen over and over in the game ( gameloop ) you see

function gameLoop() {

    // update screen label

    let labelFile;

    if (titleScreen) {
        labelFile =  "title screen.png";
    }
    else if (gameWon) {
        labelFile = "win screen.png";
    }
    else if (gameOver) {
        labelFile = "death screen.png";
    }
    else if (currentLevel === 1) {
        labelFile = "level 1.png";
    }
    else if (currentLevel === 2) {
        labelFile = "level 2.png";
    }
    else if  (currentLevel === 3) {
        labelFile = "level 3.png";
    }

    const labelPath = "./" + labelFile;

    const screenLabel = document.getElementById("screenLabel");

    if (screenLabel.getAttribute("src") !== labelPath) {

        screenLabel.src = labelPath;

        // transparent space in pngs

        const visibleRightEdge = {
            "title screen.png": 43,
            "death screen.png": 46,
            "win screen.png": 37,
            "level 1.png": 32,
            "level 2.png": 32,
            "level 3.png": 40
        };

        const rightPadding = 50 - visibleRightEdge[labelFile];

        screenLabel.style.transform =
        `translateX(${rightPadding * 3}px)`;

    }

    // title screen

    if (titleScreen) {

        ctx.fillStyle = "#6a77ac";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.imageSmoothingEnabled = false;
        
        canvas.style.cursor = "pointer";

        // jump title

        if (titleImage.complete && titleImage.naturalWidth > 0) {
            ctx.drawImage(
                titleImage,
                2, 6, 40, 11,
                300, 150, 400, 110
            );
        }

        // button bg

        ctx.fillStyle = "#566398";

        ctx.fillRect(
            playButton.x,
            playButton.y,
            playButton.width,
            playButton.height
        );

        ctx.fillRect(
            leaveButton.x,
            leaveButton.y, 
            leaveButton.width,
            leaveButton.height
        );

        // play :)

        if (playImage.complete && playImage.naturalWidth > 0) {
            ctx.drawImage(
                playImage,
                9, 9, 20, 5,
                450, 381, 100, 25
            );
        }

        // leave :(

        if (leaveImage.complete && leaveImage.naturalWidth > 0) {
            ctx.drawImage(
                leaveImage,
                9, 10, 24, 5,
                450, 449, 100, 21
            );
        }

        requestAnimationFrame(gameLoop);
        return;
    }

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

    for (const platform of activePlatforms) {

        const hitboxX = playerX + hitboxOffsetX;
        const hitboxY = playerY + hitboxOffsetY;

        const overlapsX = 
        hitboxX + hitboxWidth > platform.x &&
        hitboxX < platform.x + platform.width;

        const overlapsY =
        playerY + 25 > platform.y &&
        playerY - 36 < platform.y + platform.height;

        // hitting top

        if (
            overlapsX &&
            playerVelocityY >= 0 &&
            previousPlayerY + hitboxOffsetY + hitboxHeight <= platform.y &&
            hitboxY + hitboxHeight >= platform.y
        ) {
            playerY = platform.y - hitboxOffsetY - hitboxHeight;
            playerVelocityY = 0;
            isGrounded = true;
            isJumping = false;
        }

        // hitting bottom

        else if (
            playerX + 26 > platform.x &&
            playerX < platform.x + platform.width &&
            playerVelocityY < 0 &&
            previousPlayerY - 10 >= platform.y + platform.height &&
            playerY - 10 <= platform.y + platform.height
        ) {
            playerY = platform.y + platform.height + 10;
            playerVelocityY = 0;
            break;
        }

        // hitting left side

        else if (
            overlapsY &&
            movingRight &&
            previousPlayerX + hitboxOffsetX + hitboxWidth <= platform.x &&
            hitboxX + hitboxWidth >= platform.x
        ) {
            playerX = platform.x - hitboxOffsetX - hitboxWidth;
        }

        // hitting right side

        else if (
            overlapsY &&
            movingLeft &&
            previousPlayerX + hitboxOffsetX >= platform.x + platform.width &&
            hitboxX <= platform.x + platform.width
        ) {
            playerX = platform.x + platform.width - hitboxOffsetX
        }
    }

    // check if player touch portal

    if (
        playerX + playerSize > portal.x &&
        playerX < portal.x + portal.width &&
        playerY + playerSize > portal.y &&
        playerY < portal.y + portal.height
    ) {

        // to level 2

        if (currentLevel === 1) {
            
            currentLevel = 2;
            activePlatforms = level2Platforms;
        }

        // to level 3 

        else if (currentLevel === 2) {
            currentLevel = 3;
            activePlatforms = level3Platforms;
        }

        // to win

        else if (currentLevel === 3) {
            gameWon = true;
        }

        // clear pellets when level change

        pellets = [];

        // move player to next level
        playerX = 100;
        playerY = 580;
        playerVelocityY = 0;
        isGrounded = false;
    }

    // keep player inside top & bottom of canvas

    const jumpTopOffset = isJumping
    ? jumpFrameTopAfterAlignment[jumpFrameIndex] * (61 / 14)
    : 0;

    if (playerY - 36 + jumpTopOffset < 0) {
        playerY = 36 - jumpTopOffset;
        playerVelocityY = 0;
    }

    if (playerY + hitboxOffsetY + hitboxHeight >= canvas.height) {
        playerY = canvas.height - hitboxHeight - hitboxOffsetY;
        playerVelocityY = 0;
        isGrounded = true;
        isJumping = false;
    }

    // keep player inside left & right of canvas

    if (playerX + hitboxOffsetX < 0) {
        playerX = -hitboxOffsetX;
    }

    if (playerX + hitboxOffsetX + hitboxWidth > canvas.width) {
        playerX = canvas.width - hitboxWidth - hitboxOffsetX;
    }

    // clear previous frame

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.imageSmoothingEnabled = false

    // game win screen

    if (gameWon) {
        ctx.fillStyle = "#6a77ac"
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const mainScale = Math.min(
            canvas.width * 1.15 / winImage.naturalWidth,
            canvas.height * 0.85 / winImage.naturalHeight
        );
    
        const mainWidth = winImage.naturalWidth * mainScale;
        const mainHeight = winImage.naturalHeight * mainScale;

        const respawnScale = Math.min(
            canvas.width * 0.9 / respawnImage.naturalWidth,
            canvas.height * 0.4 / respawnImage.naturalHeight
        );

        const respawnWidth = respawnImage.naturalWidth * respawnScale; 
        const respawnHeight = respawnImage.naturalHeight * respawnScale;

        const gap = 15;
        const totalHeight = mainHeight + gap + respawnHeight;
        const startY = (canvas.height - totalHeight) / 2 + 110;

        if (winImage.complete && winImage.naturalWidth > 0) {
            ctx.drawImage(winImage, (canvas.width - mainWidth) / 2 + 127, startY, mainWidth, mainHeight);
        }

        if (respawnImage.complete && respawnImage.naturalWidth > 0) {
            ctx.drawImage(respawnImage, (canvas.width - respawnWidth) / 2, canvas.height - respawnHeight - 35, respawnWidth, respawnHeight);
        }

        requestAnimationFrame(gameLoop);
        return;
    }

    // game over screen

    if (gameOver) {
        ctx.fillStyle = "#6a77ac"
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const mainScale = Math.min(
            canvas.width * 1.15 / gameOverImage.naturalWidth,
            canvas.height * 0.85 / gameOverImage.naturalHeight
        );
    
        const mainWidth = gameOverImage.naturalWidth * mainScale;
        const mainHeight = gameOverImage.naturalHeight * mainScale;

        const respawnScale = Math.min(
            canvas.width * 0.9 / respawnImage.naturalWidth,
            canvas.height * 0.4 / respawnImage.naturalHeight
        );

        const respawnWidth = respawnImage.naturalWidth * respawnScale; 
        const respawnHeight = respawnImage.naturalHeight * respawnScale;

        const gap = 15;
        const totalHeight = mainHeight + gap + respawnHeight;
        const startY = (canvas.height - totalHeight) / 2 + 110;

        if (gameOverImage.complete && gameOverImage.naturalWidth > 0) {
            ctx.drawImage(gameOverImage, (canvas.width - mainWidth) / 2 + 98, startY, mainWidth, mainHeight);
        }

        if (respawnImage.complete && respawnImage.naturalWidth > 0) {
            ctx.drawImage(respawnImage, (canvas.width - respawnWidth) / 2, canvas.height - respawnHeight - 35, respawnWidth, respawnHeight);
            updateHealthDisplay();
        }

        requestAnimationFrame(gameLoop);
        return;
    }

    // shoot every 3 sec

    if (currentLevel === 2 && Date.now() - lastShotTime >= 1000) {
        shootPellet();
        lastShotTime = Date.now();
    }

    // move pellets & check collisions

    for (i = pellets.length - 1; i >=0; i--) {
        const pellet = pellets[i];

        // move pellet

        pellet.x += pellet.speedX;
        pellet.y += pellet.speedY;

        // find closest point on player

        const closestX = Math.max(playerX, Math.min(pellet.x, playerX + playerSize));
        const closestY = Math.max(playerY, Math.min(pellet.y, playerY + playerSize));

        const dx = pellet.x - closestX;
        const dy = pellet.y - closestY;

        // calculate distance

        if (dx * dx + dy * dy < pellet.radius * pellet.radius) {
            playerHealth = Math.max(0, playerHealth - 1);
            updateHealthDisplay();

            // gameover condition

            if (playerHealth === 0) {
                gameOver = true;
            }

            // remove pellet that hit

            pellets.splice(i, 1);
        }
    }

    // jump animation

    if (isJumping) {
        jumpFrameTimer++;

        if (jumpFrameTimer >= 6) {
            jumpFrameTimer = 0;

            if (jumpFrameIndex < jumpFrames.length - 1) {
                jumpFrameIndex++;
            }
        }
    }
    // update running animation

    updateRunAnimation();

    // draw player

    let chosenImage = playerImage;
    let isRunFrame = false; 

    // jumping priority

    if (isJumping) {
        chosenImage = jumpFrames[jumpFrameIndex];
    }

    // running when ground

    else if (isGrounded && runAnimationPhase !== "idle") {
        
        const runFrames = 
        runAnimationDirection === "left"
        ? leftRunFrames
        : rightRunFrames;

        chosenImage = runFrames[runAnimationFrame];
        isRunFrame = true;
    }

    // draw selected img

    if (chosenImage.complete && chosenImage.naturalWidth > 0) {

        if (isRunFrame) {

            // fulll image croppy

            const drawHeight = 65;

            const drawWidth = chosenImage.naturalWidth * (drawHeight / chosenImage.naturalHeight);

            // keep centered

            const scale = drawHeight / chosenImage.naturalHeight;

            const visibleCenterX = runAnimationDirection === "right" ? 4 : 11;

            const drawX = playerX + 13 - visibleCenterX * scale;

            ctx.drawImage(chosenImage, drawX, playerY + 42 - drawHeight, drawWidth, drawHeight);

        } else if (isJumping) {

            // align jump frames with hitbox

            const jumpDrawHeight = 61;

            const jumpOffsetY  =
            (29 - jumpFrameBottoms[jumpFrameIndex]) *
            (jumpDrawHeight / 14);

            ctx.drawImage(
                chosenImage,
                4, 15, 6, 14, 
                playerX, 
                playerY - 36 + jumpOffsetY,
                26, 61
            );

        }
        else {
            
            // idle animation

            ctx.drawImage(
                chosenImage, 
                4, 15, 6, 14,
                playerX, playerY - 36,
                26, 61  
            );
        }

    }  else if (playerImage.complete && playerImage.naturalWidth > 0) {

        ctx.drawImage(playerImage, 4, 15, 6, 14, playerX, playerY - 36, 26, 61);

    }

    // draw pellets

    ctx.fillStyle = "white";

    for (const pellet of pellets) {
        ctx.fillRect(pellet.x - pellet.radius, pellet.y - pellet.radius, pellet.radius * 2, pellet.radius * 2);
    }

    // draw platform

    ctx.fillStyle = "#46517d";

    for (const platform of activePlatforms) {
        ctx.fillRect( platform.x, platform.y, platform.width, platform.height );
    }

    // draw level 2 turret 

    if (currentLevel === 2) {
        ctx.fillStyle = "#566398";
        ctx.fillRect(turret.x, turret.y, turret.width, turret.height);
        ctx.strokeStyle = "#566398";
        ctx.lineWidth = 1;
        ctx.strokeRect(turret.x, turret.y, turret.width, turret.height);
    }

    // shoot pellet to player

    function shootPellet() {

        // find direction 

        const dx = playerX + playerSize / 2 - (turret.x + turret.width / 2);
        const dy = playerY + playerSize / 2 - (turret.y + turret.height / 2);

        // calc distance

        const distance = Math.sqrt(dx * dx + dy *dy);

        // create pellet

        pellets.push({
            x: turret.x + turret.width / 2,
            y: turret.y + turret.height / 2,
            radius: 4,
            speedX: (dx / distance) * 7,
            speedY: (dy / distance) *  7
        });

    }

    // draw portal

    ctx.fillStyle = "White";
    ctx.fillRect(portal.x, portal.y, portal.width, portal.height);

    // continue game loop on next frame

    requestAnimationFrame(gameLoop);
}

// jump function when player on ground

function jump() {
    if (isGrounded) {
        playerVelocityY = -12;
        isGrounded = false;

        isJumping = true;
        jumpFrameIndex = 0;
        jumpFrameTimer = 0;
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

    if ((gameOver || gameWon) && event.code === "KeyR") {
        currentLevel = 1;
        activePlatforms = platforms;

        playerX = 100;
        playerY = 620;
        playerVelocityY = 0;

        playerHealth = maxHealth;
        updateHealthDisplay();
        pellets = [];
        lastShotTime = Date.now();

        gameOver = false;
        gameWon = false; 
    }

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

// title screen mouse ctrl 

canvas.addEventListener("click", function(event) {

    if (!titleScreen) return;

    const rect = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - rect.left) * (canvas.width / rect.width);

    const mouseY = (event.clientY - rect.top) * (canvas.height / rect.height);

    // play button 

    if (
        mouseX >= playButton.x &&
        mouseX <= playButton.x + playButton.width &&
        mouseY >= playButton.y &&
        mouseY <= playButton.y + playButton.height
    ) {
        titleScreen = false; 

        // go lvl 1

        currentLevel = 1;
        activePlatforms = platforms;

        playerX = 100; 
        playerY = 620;
        playerVelocityY = 0;

        isGrounded = false;
        isJumping = false; 

        jumpFrameIndex = 0;
        jumpFrameTimer = 0;

        movingLeft = false;
        movingRight = false;

        runAnimationPhase = "idle";
        runAnimationFrame = 0;
        runAnimationTimer = 0;

        // restore health

        playerHealth = maxHealth;
        updateHealthDisplay();
        healthDisplay.style.display = "flex";

        // reset pellets

        pellets = [];
        lastShotTime = Date.now();

        gameWon = false;
        gameOver  = false;

        canvas.style.cursor = "default";
    }

    // leave button 



    if (
        mouseX >= leaveButton.x &&
        mouseX <= leaveButton.x + leaveButton.width &&
        mouseY >= leaveButton.y &&
        mouseY <= leaveButton.y + leaveButton.height

    ) {
        window.close();
    }

});

// start game :)

gameLoop(); 