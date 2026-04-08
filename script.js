
let boxes=document.querySelectorAll(".box");
let resetbutton=document.querySelector("#btn");
let newgamebtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let message=document.querySelector("#msg");
let countO=true;
const winValues=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame=()=>{
countO=true;
enableBoxes();
msgContainer.classList.add("hide");
};
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(countO===true){
            box.innerText="O";
            box.classList.add("o");
            countO=false;
        }
        else{
            box.innerText="X";
            box.classList.add("x");
            countO=true;
        }
        box.disabled=true;
        checkWinner();
    });
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const showWinner=(winner)=>{
message.innerText=`congratulations , winner is ${winner}`;
msgContainer.classList.remove("hide");
disableBoxes();
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        box.classList.remove("o","x");
    }
};
const checkWinner=()=>{
    let count=0;
    for(let pattern of winValues){
    let pos1=boxes[[pattern[0]]].innerText;
       let pos2=boxes[[pattern[1]]].innerText;
          let pos3=boxes[[pattern[2]]].innerText;
          if(pos1!=""&&pos2!=""&&pos3!=""){
            if(pos1===pos2&&pos2===pos3){
                showWinner(pos1);
                return;
            }
          }
    }
    boxes.forEach((box)=>{
        if(box.innerText!=""){
            count++;
        }
    });
    if(count===9){
        message.innerText="match is draw!";
        msgContainer.classList.remove("hide");
    }
};
resetbutton.addEventListener("click", resetGame);
newgamebtn.addEventListener("click", resetGame);