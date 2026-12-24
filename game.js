const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const playerX = 50;
const playerY = 220;
const playerSize = 30;

ctx.fillStyle = "blue";
ctx.fillRect(playerX, playerY, playerSize, playerSize);
