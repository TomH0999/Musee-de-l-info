const jeu = document.getElementById('jeu');
const joueur = document.getElementById('joueur');
const elements = document.querySelectorAll('.element');
const fenetre = document.getElementById('fenetre');
const fenetreTitre = document.getElementById('fenetre-titre');
const fenetreCorps = document.getElementById('fenetre-corps');
const btnFermer = document.getElementById('btn-fermer');
const mur = document.getElementById('mur-oubli');
const compteurOubli = document.getElementById('compteur-oubli');
const notif = document.getElementById('notifications');
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menu-btn');

menuBtn.addEventListener('click', () => {
    menu.classList.add('ferme');
    setTimeout(() => {
        menu.classList.add('cachee');
    }, 600);
    requestAnimationFrame(murAvance); 
});

let compteur = 0;

setTimeout(() => {
    joueur.style.transform = 'translate(35px, 450px)';
}, 100);

function oublier(activite) {
    const affiche = document.querySelector(`.element[data-activite="${activite}"]`);
    if (affiche && !affiche.classList.contains('oublie')) {
        affiche.classList.add('oublie');
        if (activiteEnCours === activite) {
            fermerFenetre();
        }
        notif.textContent = `Vous avez oublié le souvenir "${affiche.dataset.titre}"...`;
        notif.classList.remove('cachee');
        setTimeout(() => {
            notif.textContent = '';
            notif.classList.add('cachee');
        }, 3000);
    }
}

let alerte = false;

function murAvance() {
    const largeurMax = jeu.clientWidth;
    if (compteur < largeurMax) {
        compteur++;
        const pourcentage = (compteur / largeurMax) * 100;
        mur.style.width = `${pourcentage}%`;
        compteurOubli.textContent = `Souvenirs oubliés : ${compteur} / ${largeurMax}`;
        if (compteur >= 250) {
            oublier('voiture-elec');
            if (compteur >= 500) {
                oublier('turing');
                if (compteur >= 750) {
                    oublier('flappy-tesla');
                    if (compteur >= 1000 && !alerte) {     
                        alerte = true;
                        oublier('artemis');
                        setTimeout(() => {
                            alert('Vous avez oublié tous les souvenirs de votre périple en 2046 !');
                        }, 1500);
                    }
                }
            }
        }
        setTimeout(() => {
            requestAnimationFrame(murAvance);
        }, 100);
    }else {
        return;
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
    if (element.classList.contains('oublie')) return;

    activiteEnCours = element.dataset.activite;
    fenetreTitre.textContent = element.dataset.titre;
    fenetre.classList.remove('cachee');

    if (element.dataset.activite === 'turing') lancerJeuTuring(); // juste un exemple
    if (element.dataset.activite === 'voiture-elec') lancerJeuVoitureElec();
    if (element.dataset.activite === 'flappy-tesla') lancerJeuFlappyTesla();
    if (element.dataset.activite === 'artemis') lancerJeuArtemis();

}

let activiteEnCours = null;

function fermerFenetre() {
    fenetre.classList.add('cachee');
    if (typeof arreterJeuFlappyTesla === 'function') arreterJeuFlappyTesla();
    document.querySelectorAll('#fenetre-corps > div').forEach((jeu) => {
        jeu.classList.add('cachee');
    });
    activiteEnCours = null;
}

btnFermer.addEventListener('click', fermerFenetre);

elements.forEach((element) => {
    element.addEventListener('click', () => deplacerVersElement(element));
});

function ajusterEchelle() {
    const k = Math.min(window.innerWidth / jeu.offsetWidth, window.innerHeight / jeu.offsetHeight);
    jeu.style.transform = `scale(${k})`;
}

ajusterEchelle();
window.addEventListener('resize', ajusterEchelle);