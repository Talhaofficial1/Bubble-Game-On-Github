  var hitvalue = 0;
 var gameover = false;
function printbubble(){
    if(gameover){return;}
    var text = "";
for(var a = 1; a <= 161; a++){
   var b = Math.floor(Math.random()*10);
    text += `<div class="bubble">${b}</div>`;
}
document.querySelector(".bottom-penal").innerHTML = text;
     

}
printbubble();

//for timer 
var timer = 60;
function runtimer(){
var starttime = setInterval(function(){

    if(timer > 0){
        timer--;
        document.querySelector("#timebox").innerHTML = timer;
    }
    else{
        clearInterval(starttime);
           document.querySelector(".bottom-penal").innerHTML = `<h1>Game Over</h1>`;
         document.querySelector(".bottom-penal").style.display = "flex";
         document.querySelector(".bottom-penal").style.justifyContent = "center"; 
         document.querySelector(".bottom-penal").style.alignItems = "center"; 
            gameover = true;
             document.querySelector(".bottom-penal").style.pointerEvents = "none";
       

    }

},1000)
}
runtimer();

function getnewhit(){
    hitvalue=  Math.floor(Math.random()*10);
    document.querySelector("#hitval").innerHTML = hitvalue;
}
getnewhit();

var score = 0;
function incscores(){
score += 10;
document.querySelector("#plusscore").innerHTML = score;
}


bottom.addEventListener("click",function(details){

  var clickedvalue =  document.querySelector("#bottom").innerHTML = (Number(details.target.textContent));
  if(clickedvalue === hitvalue){
incscores();
  }
   getnewhit();
   printbubble();
   
   

})
