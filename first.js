let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgamebtn = document.querySelector("#new");
let msgc = document.querySelector(".msgr");
let msg = document.querySelector("#msg");

let turnO = true;

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];


const resetgame = () => {
    turnO = true;
    enableboxes();
    msgc.classList.add("hide");
};


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.classList.add("o");
            box.classList.remove("x");
            turnO = false;
        } else {
            box.innerText = "X";
            box.classList.add("x");
            box.classList.remove("o");
            turnO = true;
        }
        box.disabled = true;

        chckwinner();
    });
});


const disableboxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};


const enableboxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("x");
        box.classList.remove("o");
    });
};


const showwinner = (winner) => {
    msg.innerText = `Congrats! Winner is ${winner}`;
    msgc.classList.remove("hide");
    disableboxes();
};

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msgc.classList.remove("hide");
    disableboxes();
};

const chckwinner = () => {
    let winnerFound = false;

    for (let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showwinner(pos1);
            winnerFound = true;
            return;
        }
    }

    let allFilled = true;
    boxes.forEach((box) => {
        if (box.innerText === "") {
            allFilled = false;
        }
    });

    if (allFilled && !winnerFound) {
        showDraw();
    }
};


newgamebtn.addEventListener("click", resetgame);
reset.addEventListener("click", resetgame);