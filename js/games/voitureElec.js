var i = 0, id = null, width = 0;
var acc = 1;
var maxAcc = 7;

function lancerJeuVoitureElec(){
    const element = document.querySelector('#voitureElec');
    element.classList.remove('cachee');
}

function move() {
    if (i == 0) {
        i = 1;
        width = 0;
        acc = 1;
        var elem = document.getElementById("myBar");
        id = setInterval(frame, 50);

        function frame() {
            acc = Math.min(acc + 1, maxAcc);
            width += acc;
            if (width >= 100) {
                width = 100;
                clearInterval(id);
                i = 0;
            }
            elem.style.width = width + "%";
        }
    }
}

function stopmove() {
    if (i == 0) return;
    clearInterval(id);
    if (width >= 85 && width < 100) {
        alert("La voiture est chargée à " + Math.round(width) + " % ✔");
    } else if (width >= 100) {
        alert("La voiture est trop chargée : " + Math.round(width) + " %");
    } else {
        alert("La voiture n'est pas assez chargée : " + Math.round(width) + " %");
    }
    i = 0;
    width = 0;
    acc = 1;
}   