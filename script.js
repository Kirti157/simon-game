let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "orange","blue"];

let started = false;
let level = 0;

let h3 =document.querySelector("h3");

document.addEventListener("dblclick", function(){
    // console.log("ye bai ho ki!");
if(started==false){
    started = true;
    h3.innerText="Press the key.Start the game.";
    console.log("game started"+started);
    levelUp();
}
});
//flashing
function flashUp(btn){
btn.classList.add("flash");
setTimeout(function(){ 
    btn.classList.remove("flash");
},1000);
}
function levelUp(){
    userSeq=[];
    level++;
    console.log(`level ${level} is going on.`);
    h3.innerText=`Level ${level}`;
    let randomIndx = Math.floor(Math.random()*3);
    let randomColor = btns[randomIndx];
    let randombtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log("this is the gameseq:"+gameSeq);
    flashUp(randombtn);
}
function reset(){
     h3.innerHTML=`Game over!Your score is<b> ${level}.<b/><br> Press key double times to start.`;
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}
// checking
function checkAns(idx){
    
 if (userSeq[idx]===gameSeq[idx]){
    if(userSeq.length == gameSeq.length){
        setTimeout(levelUp,1000);
      }
 }else{  document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    },500);
   reset();
    console.log("game over.");
 }
}

function btnPress(){
    //Pressed button.
    let btn = this;
     userColor = btn.getAttribute("id");
userSeq.push(userColor);
console.log("this is the userseq:"+userSeq);

checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);
}
