const joueur = document.getElementById('joueur');
const elements = document.querySelectorAll('.element');

joueur.style.transform = 'translate(35px, 326px)';

function deplacerVersElement(element) {
    const x = element.dataset.x;
    const y = element.dataset.y;
    joueur.style.transform = `translate(${x}px, ${y}px)`;
}

elements.forEach((element) => {
    element.addEventListener('click', () => {
        deplacerVersElement(element);
    });
});