const terrain = document.getElementById('terrain');
const joueur = document.getElementById('joueur');
const elements = document.querySelectorAll('.element');
const fenetre = document.getElementById('fenetre');
const fenetreTitre = document.getElementById('fenetre-titre');
const fenetreCorps = document.getElementById('fenetre-corps');
const btnFermer = document.getElementById('btn-fermer');
const mur = document.getElementById('mur-oubli');
const compteurOubli = document.getElementById('compteur-oubli');

setTimeout(() => {
    joueur.style.transform = 'translate(35px, 450px)';
}, 100);

function murAvance() {
    const largeurMax = terrain.style.width;
    if (compteur < largeurMax) {
        compteur++;
        mur.style.width = `${compteur}px`;
        compteurOubli.textContent = `${compteur} / ${largeurMax}`;
        requestAnimationFrame(murAvance);
    } else {
        alert('')
    }
}

function deplacerVersElement(element) {
    const cible = `translate(${element.dataset.x}px, ${element.dataset.y}px)`;

    if (joueur.style.transform === cible) {
        ouvrirFenetre(element);
        return;
    }
    joueur.style.backgroundImage = `url('Ressources Images/personnage-marche.png')`;
    joueur.style.transform = cible;
    joueur.addEventListener('transitionend', () => {
        joueur.style.backgroundImage = `url('Ressources Images/personnage.png')`;
        ouvrirFenetre(element);
    }, { once: true });
}

function ouvrirFenetre(element) {
    fenetreTitre.textContent = element.dataset.titre;
    fenetre.classList.remove('cachee');

    if (element.dataset.activite === 'turing') lancerJeuTuring(); // juste un exemple
    if (element.dataset.activite === 'voiture-elec') lancerJeuVoitureElec();
    if (element.dataset.activite === 'flappy-tesla') lancerJeuFlappyTesla();
    if (element.dataset.activite === 'artemis') lancerJeuArtemis();

}

btnFermer.addEventListener('click', () => {
    fenetre.classList.add('cachee');
    if (typeof arreterJeuFlappyTesla === 'function') arreterJeuFlappyTesla();
    document.querySelectorAll('#fenetre-corps > div').forEach((jeu) => {
        jeu.classList.add('cachee');
    });
});

elements.forEach((element) => {
    element.addEventListener('click', () => deplacerVersElement(element));
});

const jeu = document.getElementById('jeu');

function ajusterEchelle() {
    const k = Math.min(window.innerWidth / jeu.offsetWidth, window.innerHeight / jeu.offsetHeight);
    jeu.style.transform = `scale(${k})`;
}

ajusterEchelle();
window.addEventListener('resize', ajusterEchelle);
