let boxes = document.querySelectorAll(".box");
let resetgame = document.querySelector("#reset");
let NewGame = document.querySelector("#Newgame");
let msg = document.querySelector(".msg");
let mes = document.querySelector("#mes");


let turnO = true;

const patterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [6, 7, 8],
  [1, 4, 7],
  [2, 5, 8],
  [3, 4, 5],
  [2, 4, 6]

];
const reset = () => {
  turnO = true;
  enabled();
  msg.classList.add("hide");
  
}



boxes.forEach((box) =>{
  box.addEventListener("click", () => {
    
    if (turnO) {  
    box.innerText = "O";
    turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    checkwinner();
  });
});

const disabled = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
}

const enabled = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
}

const showWinner = (winner) => {
  msg.innerText = `Congratulation, Winner is ${winner}`;
  msg.classList.remove("hide");
  disabled();
  
}

const checkwinner = () => {
  for(let patt of patterns) {
    
      let pos1 =boxes[patt[0]].innerText;
      let pos2 = boxes[patt[1]].innerText;
      let pos3 = boxes[patt[2]].innerText;

      if(pos1 != "" && pos2 != "" && pos3 != "") {
        if(pos1 === pos2 && pos2 === pos3) {
         

          showWinner(pos1);
        }
      }
  
  }
};

NewGame.addEventListener("click", reset);
resetgame.addEventListener("click", reset);


