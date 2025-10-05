// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Clase Ball (Pelota)
class Ball {
    constructor(x, y, radius, speedX, speedY, color = 'white') {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.speedX = speedX;
        this.speedY = speedY;
        this.color = color;
    }
    draw(color = this.color) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.closePath();
    }
    move() {
        this.x += this.speedX;
        this.y += this.speedY;
        // Colisión con la parte superior e inferior
        if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
            this.speedY = -this.speedY;
        }
    }
    reset() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.speedX = -this.speedX; // Cambia dirección al resetear
    }
}

// Clase Paddle (Paleta)
class Paddle {
    constructor(x, y, width, height, isPlayerControlled = false, color = 'white') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.isPlayerControlled = isPlayerControlled;
        this.speed = 5;
        this.color = color;
    }
    draw(color = this.color) {
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    move(direction) {
        if (direction === 'up' && this.y > 0) {
            this.y -= this.speed;
        } else if (direction === 'down' && this.y + this.height < canvas.height) {
            this.y += this.speed;
        }
    }
    // Movimiento de la paleta automática (IA)
    autoMove(ball) {
        if (ball.y < this.y + this.height / 2) {
            this.y -= this.speed;
        } else if (ball.y > this.y + this.height / 2) {
            this.y += this.speed;
        }
    }
}

// Clase Game (Controla el juego)
class Game {
    constructor() {
        this.balls = [
            new Ball(canvas.width / 2, canvas.height / 2, 10, 4, 4),
            new Ball(canvas.width / 2, canvas.height / 2, 15, 3, 2, 'blue'),
            new Ball(canvas.width / 2, canvas.height / 2, 7, 4, 5, 'cyan'),
            new Ball(canvas.width / 2, canvas.height / 2, 20, 3, 2, 'orange'),
            new Ball(canvas.width / 2, canvas.height / 2, 2, 1, 1, 'yellow')
        ];

        this.paddlePlayer = new Paddle(0, canvas.height / 2 - 50, 10, 100, true, '#F54927');
        this.paddleCPU = new Paddle(canvas.width - 10, canvas.height / 2 - 50, 10, 100, false);
        this.keys = {};
    }

    draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.balls.forEach(ball => ball.draw());
        this.paddlePlayer.draw();
        this.paddleCPU.draw();
    }

    update() {
        // Movimiento de jugador
        if (this.keys['ArrowUp']) {
            this.paddlePlayer.move('up');
        } 
        if (this.keys['ArrowDown']) {
            this.paddlePlayer.move('down');
        }

        // Movimiento de CPU (IA)
        this.paddleCPU.autoMove(this.balls[0]);

        // Actualizar todas las pelotas
        this.balls.forEach(ball => {
            ball.move();

            // Colisiones con jugador
            if (
                ball.x - ball.radius <= this.paddlePlayer.x + this.paddlePlayer.width &&
                ball.y >= this.paddlePlayer.y &&
                ball.y <= this.paddlePlayer.y + this.paddlePlayer.height
            ) {
                ball.speedX = -ball.speedX;
            }

            // Colisiones con CPU
            if (
                ball.x + ball.radius >= this.paddleCPU.x &&
                ball.y >= this.paddleCPU.y &&
                ball.y <= this.paddleCPU.y + this.paddleCPU.height
            ) {
                ball.speedX = -ball.speedX;
            }

            // Reset si sale del borde
            if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= canvas.width) {
                ball.reset();
            }
        });
    }

    handleInput() {
        window.addEventListener('keydown', event => {
            this.keys[event.key] = true;
        });
        window.addEventListener('keyup', event => {
            this.keys[e.key] = false;
        });
    }

    run() {
        this.handleInput();
        const loop = () => {
            this.update();
            this.draw();
            requestAnimationFrame(loop);
        };
        loop();
    }
}


// Crear instancia del juego y ejecutarlo
const game = new Game();
game.run();