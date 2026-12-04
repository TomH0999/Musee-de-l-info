var i = 0, id = null, width = 0;
var acc = 1;
var maxAcc = 7;
const htmlInitialVoiture = document.querySelector('#voitureElec').innerHTML;


function lancerJeuVoitureElec(){
    const element = document.querySelector('#voitureElec');
    element.innerHTML = htmlInitialVoiture;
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
                elem.style.width = "100%";
                clearInterval(id);
                i = 0;
                alert("La voiture est trop chargée : 100 %");
                return;
            }
            elem.style.width = width + "%";
        }
    }
}

function stopmove() {
    if (i == 0) return;
    clearInterval(id);
    if (width >= 85 && width < 100) {
        setTimeout(() => {
            document.querySelector('#voitureElec').innerHTML = `
                <div>
                    <p><strong>La voiture est chargée à ${Math.round(width)} % ✔</strong></p>
                    <img src="Ressources Images/image-fin-voiture-elec.png" alt="Illustration victoire" class="img-paysage">
                    <p>
                        2006 : alors que la voiture électrique est jugée lente et sans avenir, un outsider californien renverse la table en dévoilant le prototype de la Tesla Roadster. Son coup de génie ? Assembler 6 831 petites cellules lithium-ion — les mêmes que dans nos ordinateurs portables — pour créer la première batterie capable de propulser une sportive à plus de 350 km d'autonomie. Le pari est gagné : l'électrique cesse d'être un gadget écologique pour devenir désirable, déclenchant une course mondiale vers l'automobile connectée et zéro émission.
                    </p>
                </div>
            `;
        }, 300);
    }else {
        alert("La voiture n'est pas assez chargée : " + Math.round(width) + " %");
    }
    i = 0;
    width = 0;
    acc = 1;
}   