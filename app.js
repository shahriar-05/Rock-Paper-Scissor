let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll("img");
const msg=document.querySelector("#msg");

const my_score=document.querySelector("#my-score");
const comp_score=document.querySelector("#comp-score");

const reset_button=document.querySelector(".reset-button");


//generate computer choice
const gen_comp_choice = () => {
    const options = ["rock", "paper", "scissors"];
    let index = Math.floor(Math.random() * 3);
    return options[index];
};


//game draw function
const drawGame = () => {
    msg.innerText="Move drawn. Go again!";
    msg.style.background="#901E3E";
}


//show winner
function showWinner(userwin,userchoice,comp_choice){
    if(userwin){
        userscore++;
        my_score.innerText=userscore;
        msg.innerText=`You win! ${userchoice} beats ${comp_choice}`;
        msg.style.background="#3f8f29";
    }
    else{
        compscore++;
        comp_score.innerText=compscore;
        msg.innerText=`You lose! ${comp_choice} beats ${userchoice}`;
        msg.style.background="#de1a24";
    }
}


//play game
const playgame = (userchoice) => {
    console.log(userchoice);
    //now generate computer choice
    let comp_choice = gen_comp_choice();

    console.log(comp_choice);
    //game logic-draw
    if (userchoice == comp_choice) {
        drawGame();
    }
    else {
        let userwin = true;
        if (userchoice == "rock") {
            //comp choice-paper,scissor
            userwin = comp_choice == "paper" ? false : true;
        }

        else if (userchoice == "paper") {
            //comp choice-rock,scissor
            userwin = comp_choice == "scissors" ? false : true;
        }

        else{
            //comp choice-rock,paper
            userwin = comp_choice == "rock" ? false : true;
        }

        showWinner(userwin,userchoice,comp_choice);
    }

};



//button event handler
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userchoice = choice.getAttribute("id");

        playgame(userchoice);
    })
});

reset_button.addEventListener("click",()=>{
my_score.innerText="0";
comp_score.innerText="0";
msg.innerText="Select your move";
msg.style.background="#901E3E";
})