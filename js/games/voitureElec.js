var i = 0;

function lancerJeuVoitureElec() {
    const jeu = document.getElementById('voiture-elec');
    jeu.classList.remove('cachee');
}

function move() {
    if (i == 0) {
        i = 1;
        var elem = document.getElementById("myBar");
        var width = 1;
        var id = setInterval(frame, 10);
        function frame() {
            if (width >= 100) {
                clearInterval(id);
                i = 0;
            } else {
                width++;
                elem.style.width = width + "%";
            }
        }
    }
}   