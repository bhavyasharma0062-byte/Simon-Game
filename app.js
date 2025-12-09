let gameSeq=[];
let userSeq=[];

let btn=["red","green","blue","yellow"];
let started=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(event){
    if (event.key === " ") {
        // console.log("You pressed: " + event.key);

        if(started==false){
            console.log("game started")
            started=true;
            levelUp();
        }
    }
});


function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 300);
}
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    //random color
    let ranIdx=Math.floor((Math.random())*4)
    let ranColor=btn[ranIdx];
    let ranBtn=document.querySelector(`.${ranColor}`)
    gameSeq.push(ranColor);
    console.log(gameSeq);
    // console.log(ranIdx);
    // console.log(ranColor);
    // console.log(ranBtn);
    
    setTimeout(btnFlash(ranBtn),500);

}

function checkAns(){
    // console.log("ok")
    // let idx=level-1; ya galat ha 
    let idx = userSeq.length - 1;
    if(userSeq[idx]==gameSeq[idx]){
        // console.log("same value")
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        h2.innerHTML=`Game Over! , Scoor is <b>${level}<b> Press any key to restart.`;
        // h2.innerText=`Game Over! Press any key to restart.`;
        document.querySelector("body").style.backgroundColor="#ff2052w";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="#DFFFD6";
        },200);

        // console.log("Game Over! Press any key to restart.")
        reset();
        // console.log("Game Reset")
    }
}

function btnPress(){
    // console.log("Button was Pressed");
    // console.log(this);
    btnFlash(this);
    let userColor=this.getAttribute("id");
    console.log(userColor);
    userSeq.push(userColor);
    checkAns();

}


let allBtns=document.querySelectorAll(".btn");
for(btns of allBtns){
    btns .addEventListener("click",btnPress);
}

function reset(){
    gameSeq=[];
    userSeq=[];
    level=0;
    started=false;
}