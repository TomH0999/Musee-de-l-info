
const OBSTACLES_A_ESQUIVER = 10;
const HAUTEUR_JEU = 500;
const HAUTEUR_TROU = 220;
const MARGE = 20;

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
    hole.style.height = HAUTEUR_TROU + "px";
    const holeY = 20 + Math.random() * (HAUTEUR_JEU - HAUTEUR_TROU - 40);
    hole.style.top = (holeY - HAUTEUR_JEU) + "px";
}

function relancerAnimations() {
    [block, hole].forEach((el) => {
        el.style.animation = "none";
        void el.offsetWidth;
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
        document.querySelector('#flappy-tesla').innerHTML = `
            <div>
                <p><strong>Vous avez passé toutes les portes ! ✔</strong></p>
                <img src="Ressources Images/image-fin-flappy-tesla.png" alt="Illustration victoire" class="img-paysage">
                <p>
                    Née en 2008 comme première sportive de série à batterie lithium-ion et entrée dans la légende en 2018 à bord d'une fusée Falcon Heavy, la Tesla Roadster a écrit un chapitre totalement fou en octobre 2026. Équipée de dix propulseurs à air comprimé hérités de SpaceX et d'un système d'aspiration sous le châssis, cette nouvelle génération pulvérise le 0 à 100 km/h en moins d'une seconde. Sa déclinaison extrême baptisée « Rocket » — non homologuée sur route et réservée sur invitation — utilise même ces tuyères pour quitter brièvement le sol, exécuter des vrilles en plein air et atterrir.
                </p>
            </div>
        `;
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
