let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newgame = document.querySelector("#new-game");
let msgcntr = document.querySelector(".msg");
let msg = document.querySelector(".msg p"); // Assuming there's a `<p>` inside `.msg`

// All possible winning patterns
let winpattern = [
    [0, 1, 2], [0, 3, 6], [0, 4, 8], [1, 4, 7],
    [2, 5, 8], [2, 4, 6], [3, 4, 5], [6, 7, 8]
];

let player0 = true; // 'O' starts first

// Event listener for each box
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Count number of clicks");
        if (player0) {
            box.innerText = "O";
            player0 = false;
        } else {
            box.innerText = "X";
            player0 = true;
        }
        box.disabled = true;
        checkWinner(); // Function call
    });
});

// Function to display winner message
const showWinner = (winner) => {
    msg.innerText = `Congratulations ! Winner is ${winner}`;
    msgcntr.classList.remove("hide"); 
};

// Function to check the winner
let checkWinner = () => {
    for (let pattern of winpattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner", pos1val);
                showWinner(pos1val);
                disableAllBoxes();
                return;
            }
        }
    }
};

// Function to disable all boxes after the game ends
const disableAllBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

// Function to reset the game
const resetGame = () => {
    player0 = true;
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    msgcntr.classList.add("remove"); // Hide winner message
};

resetbtn.addEventListener("click", resetGame);
newgame.addEventListener("click", resetGame);
