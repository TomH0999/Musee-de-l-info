//Vidéo utilisée https://www.youtube.com/watch?v=3SsYZDJdeXk

const OBSTACLES_A_ESQUIVER = 10;
const HAUTEUR_JEU = 500;
const HAUTEUR_TROU = 220;
const MARGE = 12; // tolérance de collision (px) autour de la voiture

const game = document.getElementById("game");
const block = document.getElementById("block");
const hole = document.getElementById("hole");
const character = document.getElementById("character");

let jumping = false;
let counter = 0;
let enCours = false;
let boucle = null;
let jumpInterval = null;

function placerTrou() {
    // le trou occupe de holeY à holeY + 200, toujours dans le cadre de 500px
    hole.style.height = HAUTEUR_TROU + "px";
    const holeY = 20 + Math.random() * (HAUTEUR_JEU - HAUTEUR_TROU - 40);
    hole.style.top = (holeY - HAUTEUR_JEU) + "px";
}

function relancerAnimations() {
    [block, hole].forEach((el) => {
        el.style.animation = "none";
        void el.offsetWidth; // force le navigateur à relancer l'animation
        el.style.animation = "";
    });
}

function lancerJeuFlappyTesla() {
    document.querySelector('#flappy-tesla').classList.remove('cachee');
    demarrerFlappy();
}

function demarrerFlappy() {
    arreterJeuFlappyTesla();
    counter = 0;
    jumping = false;
    character.style.top = "200px";
    placerTrou();
    relancerAnimations();
    enCours = true;
    boucle = setInterval(tick, 10);
}

function arreterJeuFlappyTesla() {
    enCours = false;
    clearInterval(boucle);
    clearInterval(jumpInterval);
    jumping = false;
}

hole.addEventListener('animationiteration', () => {
    if (!enCours) return;
    placerTrou();
    counter++;
});

function tick() {
    let characterTop = parseFloat(getComputedStyle(character).top);
    if (!jumping) {
        characterTop += 2;
        character.style.top = characterTop + "px";
    }

    const blockLeft = parseFloat(getComputedStyle(block).left);
    const holeY = HAUTEUR_JEU + parseFloat(getComputedStyle(hole).top);
    const hCar = character.offsetHeight;
    const lCar = character.offsetWidth;

    const toucheSol = characterTop + hCar > HAUTEUR_JEU;
    const dansColonne = blockLeft < character.offsetLeft + lCar - MARGE && blockLeft + block.offsetWidth > character.offsetLeft + MARGE;
    const toucheObstacle = dansColonne && (characterTop + MARGE < holeY || characterTop + hCar - MARGE > holeY + HAUTEUR_TROU);

    if (toucheSol || toucheObstacle) {
        const score = counter;
        arreterJeuFlappyTesla();
        alert("Perdu ! Obstacles évités : " + score + "/" + OBSTACLES_A_ESQUIVER);
        demarrerFlappy();
        return;
    }

    if (counter >= OBSTACLES_A_ESQUIVER) {
        arreterJeuFlappyTesla();
        alert("Bravo, vous avez esquivé tous les obstacles !");
        demarrerFlappy();
    }
}

function jump() {
    if (!enCours) return;
    clearInterval(jumpInterval);
    jumping = true;
    let jumpingCount = 0;
    jumpInterval = setInterval(() => {
        const characterTop = parseFloat(getComputedStyle(character).top);
        if (characterTop > 6) {
            character.style.top = (characterTop - 5.5) + "px";
        }
        if (++jumpingCount > 20) {
            clearInterval(jumpInterval);
            jumping = false;
        }
    }, 10);
}

game.addEventListener('click', jump);
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && enCours) {
        e.preventDefault();
        jump();
    }
});
