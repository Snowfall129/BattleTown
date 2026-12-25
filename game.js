const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const playerX = 200;
const playerY = 600;
const playerSize = 50;

ctx.fillStyle = "blue";
ctx.fillRect(playerX, playerY, playerSize, playerSize);

