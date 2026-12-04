var block = document.getElementById("block");
var hole = document.getElementById("hole");

function lancerJeuFlappyTesla(){
    const element = document.querySelector('#flappy-tesla');
    element.classList.remove('cachee');
}

function jouerFlappyTesla(){
  hole.addEventListener('animationiteration', () => {
    var random = -((Math.random()*300)+150);
    hole.style.top =  random + "px";
  });
}
