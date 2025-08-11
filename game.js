const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let player = { x: 50, y: canvas.height - 150, width: 50, height: 50, dy: 0, jumping: false, doubleJump: false, glide: false };
let gravity = 1;
let jumpPower = -15;
let obstacles = [];
let score = 0;
let gameSpeed = 6;

document.addEventListener('touchstart', handleTouchStart);
document.addEventListener('touchend', handleTouchEnd);

function handleTouchStart(e) {
    if (!player.jumping) {
        player.dy = jumpPower;
        player.jumping = true;
    } else if (!player.doubleJump) {
        player.dy = jumpPower;
        player.doubleJump = true;
    } else {
        player.glide = true;
    }
}

function handleTouchEnd(e) {
    player.glide = false;
}

function spawnObstacle() {
    let size = Math.random() * 50 + 20;
    obstacles.push({ x: canvas.width, y: canvas.height - size, width: size, height: size });
}

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Player
    player.y += player.dy;
    if (player.glide) {
        player.dy += gravity * 0.2;
    } else {
        player.dy += gravity;
    }
    if (player.y > canvas.height - player.height) {
        player.y = canvas.height - player.height;
        player.jumping = false;
        player.doubleJump = false;
        player.dy = 0;
    }

    ctx.fillStyle = 'yellow';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Obstacles
    obstacles.forEach((obs, index) => {
        obs.x -= gameSpeed;
        ctx.fillStyle = 'red';
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        if (obs.x + obs.width < 0) {
            obstacles.splice(index, 1);
            score++;
            if (score % 5 === 0) gameSpeed++;
        }

        if (player.x < obs.x + obs.width &&
            player.x + player.width > obs.x &&
            player.y < obs.y + obs.height &&
            player.height + player.y > obs.y) {
            alert("Game Over! Score: " + score);
            document.location.reload();
        }
    });

    // Score
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText("Score: " + score, 20, 30);

    requestAnimationFrame(update);
}

setInterval(spawnObstacle, 2000);
update();
