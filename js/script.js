const joueur = document.getElementById('joueur');
const elements = document.querySelectorAll('.element');
const fenetre = document.getElementById('fenetre');
const fenetreTitre = document.getElementById('fenetre-titre');
const fenetreCorps = document.getElementById('fenetre-corps');
const btnFermer = document.getElementById('btn-fermer');

setTimeout(() => {
    joueur.style.transform = 'translate(35px, 326px)';
}, 100);

function deplacerVersElement(element) {
    const cible = `translate(${element.dataset.x}px, ${element.dataset.y}px)`;

    if (joueur.style.transform === cible) {
        ouvrirFenetre(element);
        return;
    }

    joueur.style.transform = cible;
    joueur.addEventListener('transitionend', () => ouvrirFenetre(element), { once: true });
}

function ouvrirFenetre(element) {
    fenetreTitre.textContent = element.dataset.titre;
    fenetre.classList.remove('cachee');

    if (element.dataset.activite === 'turing') lancerJeuTuring(); // juste un exemple
    if (element.dataset.activite === 'voiture-elec') lancerJeuVoitureElec();
    if (element.dataset.activite === 'flappy-tesla') lancerJeuFlappyTesla();
}

btnFermer.addEventListener('click', () => {
    fenetre.classList.add('cachee');
    document.querySelectorAll('#fenetre-corps > div').forEach((jeu) => {
        jeu.classList.add('cachee');
    });
});

elements.forEach((element) => {
    element.addEventListener('click', () => deplacerVersElement(element));
});
// Mise à l'échelle du jeu selon la taille de la fenêtre
const jeu = document.getElementById('jeu');

function ajusterEchelle() {
    // offsetWidth/offsetHeight ignorent le transform : on a la taille réelle (bordures incluses)
    const k = Math.min(window.innerWidth / jeu.offsetWidth, window.innerHeight / jeu.offsetHeight);
    jeu.style.transform = `scale(${k})`;
}

ajusterEchelle();
window.addEventListener('resize', ajusterEchelle);
