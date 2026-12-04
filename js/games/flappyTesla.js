//Vidéo utilisée https://www.youtube.com/watch?v=3SsYZDJdeXk

var block = document.getElementById("block");
var hole = document.getElementById("hole");
var character = document.getElementById("character");
var jumping = 0;
var counter = 0;

function lancerJeuFlappyTesla(){
    const element = document.querySelector('#flappy-tesla');
    element.classList.remove('cachee');
}
  hole.addEventListener('animationiteration', () => {
    var random = Math.random()*3;
    var top = (random*100)+150;
    hole.style.top =  -(top) + "px";
    counter++;
  });

  setInterval(function(){
    resetCounter();
    var characterTop =  
    parseInt(window.getComputedStyle(character).getPropertyValue("top"));
    if(jumping==0){
    character.style.top = (characterTop + 2)+"px";
    }
    var blockleft = parseInt(window.getComputedStyle(block).getPropertyValue("left"));
    var holeTop = parseInt(window.getComputedStyle(hole).getPropertyValue("top"));
    var characterTop =  
    parseInt(window.getComputedStyle(character).getPropertyValue("top"));
    var cTop = -(500-characterTop);
    if((characterTop>720) || ((blockleft<20) && (blockleft>-50)&& ((cTop<holeTop) || (cTop+20>holeTop+200)))){
      alert("Perdu nombre d'obstacles évités " + counter + "/1O");
      character.style.top = 300 + "px";
      holeLeft
    }

    if(counter >= 3){
      alert("Bravo vous avez esquivé tout les obstacles")
      resetCounter();
    }
  }, 10);
    
  function jump(){
    
    jumping = 1;
    let jumpingCount = 0
    var jumpInterval = setInterval(function(){
      var characterTop =  
      parseInt(window.getComputedStyle(character).getPropertyValue("top"));
      if((characterTop>6) && (counter<15)){
      character.style.top = (characterTop - 5.5)+"px";
      }
      if(jumpingCount>20){
        clearInterval(jumpInterval);
        jumping=0;
        jumpingCount=0;
      }
      jumpingCount++;
    },10);
  }

  function resetCounter(){
    counter = 0;
  }