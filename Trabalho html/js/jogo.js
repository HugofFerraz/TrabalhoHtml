const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const gameBoard = document.getElementById('game-board');

const jump = () => {
    // Impede de pular se o Mario já estiver no ar (evita bug de pular duas vezes)
    if (mario.classList.contains('jump-animation')) return;

    mario.classList.add('jump-animation');

    setTimeout(() => {
        mario.classList.remove('jump-animation');
    }, 500);
}

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Se o tubo colidir com o Mario
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
        
        // Para as animações
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        // Troca a imagem para game over
        mario.src = '../img/game-over.png'; 
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        clearInterval(loop);
    }
}, 10);

// Controles: Tecla Espaço e Clique na tela (para celular)
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        event.preventDefault(); // Evita que a página desça ao apertar espaço
        jump();
    }
});

gameBoard.addEventListener('click', jump);