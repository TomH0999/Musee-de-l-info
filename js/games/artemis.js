const artemisConteneur = document.getElementById('artemis');
const fusee = document.getElementById('fusee');

let jeuActif = false;
let boucleId = null;
let compteurArtemis = 0;
let asteroids = [];
let spawnTimer = 0;

const OBJECTIF = 15;

function creerAsteroide() {
    const el = document.createElement('div');
    el.className = 'asteroide';
    const taille = 40 + compteurArtemis * 2;
    el.style.width = taille + 'px';
    el.style.height = taille + 'px';
    el.style.left = Math.floor(Math.random() * (400 - taille)) + 'px';
    el.style.top = '-50px';
    document.getElementById('artemisGame').appendChild(el);
    return {
        el: el,
        top: -50,
        taille: taille
    };
}

function lancerJeuArtemis(){
    document.getElementById('fenetre').classList.remove('cachee');
    artemisConteneur.classList.remove('cachee');

    document.querySelectorAll('.asteroide').forEach(el => el.remove());
    asteroids = [];
    fusee.style.left = '140px';
    compteurArtemis = 0;
    spawnTimer = 0;

    // Premier spawn
    asteroids.push(creerAsteroide());

    jeuActif = true;
    boucleJeu();
}

function boucleJeu() {
    if (!jeuActif) return;

    const vitesse = 2 + compteurArtemis * 0.15;

    // Déplacer tous les astéroïdes
    for (let i = asteroids.length - 1; i >= 0; i--) {
        asteroids[i].top += vitesse;
        asteroids[i].el.style.top = asteroids[i].top + 'px';

        // Collision
        if (verifierCollision(asteroids[i].el)) {
            arreterJeu();
            return;
        }

        // Sorti du bas → esquive réussie
        if (asteroids[i].top > 500) {
            asteroids[i].el.remove();
            asteroids.splice(i, 1);
            compteurArtemis++;

            if (compteurArtemis >= OBJECTIF) {
                gagnerJeu();
                return;
            }
        }
    }

    // Spawn : fréquence augmente avec le compteur
    spawnTimer++;
    const intervalle = Math.max(20, 60 - compteurArtemis * 1); // de 60 à 20 frames

    if (spawnTimer >= intervalle) {
        spawnTimer = 0;

        // Nombre d'astéroïdes à spawn simultanément
        let nbSpawn = 1;
        if (compteurArtemis >= 10) nbSpawn = 2;
        if (compteurArtemis >= 25) nbSpawn = 3;
        if (compteurArtemis >= 40) nbSpawn = 4;

        // Limite max d'astéroïdes à l'écran
        const maxEcran = 5;
        for (let s = 0; s < nbSpawn && asteroids.length < maxEcran; s++) {
            asteroids.push(creerAsteroide());
        }
    }

    boucleId = requestAnimationFrame(boucleJeu);
}

function verifierCollision(el) {
    const f = fusee.getBoundingClientRect();
    const a = el.getBoundingClientRect();
    const margin = 15;

    return (
        f.left + margin < a.right &&
        f.right - margin > a.left &&
        f.top + margin < a.bottom &&
        f.bottom - margin > a.top
    );
}

function arreterJeu() {
    compteurArtemis = 0;
    jeuActif = false;
    cancelAnimationFrame(boucleId);
    alert('Collision ! Vous avez perdu.');
    document.querySelectorAll('.asteroide').forEach(el => el.remove());
    artemisConteneur.classList.add('cachee');
    document.getElementById('fenetre').classList.add('cachee');
}

function gagnerJeu() {
    compteurArtemis = 0;
    jeuActif = false;
    cancelAnimationFrame(boucleId);
    alert('Félicitations ! Vous avez esquivé 15 astéroïdes !');
    document.querySelectorAll('.asteroide').forEach(el => el.remove());
    artemisConteneur.innerHTML = `
            <div>
                <p><strong>Vous avez esquivé tous les astéroïdes ! ✔</strong></p>
                <img src="Ressources Images/image-fin-artemis.png" alt="Illustration victoire" class="img-paysage">
                <p>
                    Début 2028 : plus d'un demi-siècle après Apollo 17, la mission Artemis IV s'élance pour marquer le grand retour de l'être humain à la surface de la Lune. Une fois en orbite lunaire à bord de la capsule Orion, deux des quatre astronautes basculent dans un atterrisseur géant — le Starship de SpaceX ou le Blue Moon de Blue Origin — pour se poser près du pôle Sud. Leur objectif durant cette semaine historique : explorer les glaces cachées des cratères éternellement plongés dans l'ombre et poser les bases d'une future colonie spatiale vers Mars.
                </p>
            </div>
        `;
}

document.addEventListener('keydown', function(event) {
    if (!jeuActif) return;

    const step = 10;
    const fuseeLeft = parseInt(fusee.style.left, 10) || 0;

    switch (event.key) {
        case 'ArrowLeft':
            if (fuseeLeft > 0) fusee.style.left = (fuseeLeft - step) + 'px';
            break;
        case 'ArrowRight':
            if (fuseeLeft < 300) fusee.style.left = (fuseeLeft + step) + 'px';
            break;
    }
});   