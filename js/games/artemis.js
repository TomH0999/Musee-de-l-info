const asteroid = document.getElementById("astero");
const artemis = document.getElementById('artemis');

function lancerJeuArtemis(){
    document.querySelector('#artemis').classList.remove('cachee');
}

document.addEventListener('keydown', function(event) {
    const step = 10;
    const artemisLeft = parseInt(artemis.style.left, 10) || 0;

    switch (event.key) {
        case 'ArrowLeft':
            artemis.style.left = (artemisLeft - step) + 'px'; // ← artemisLeft, pas currentLeft
            break;
        case 'ArrowRight':
            artemis.style.left = (artemisLeft + step) + 'px'; // ← idem
            break;
    }
});   