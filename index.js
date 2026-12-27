let stone=document.querySelector("#stone");
const computerChoice = () => {
    const choices = ["stone", "paper", "scissors"];
    const index = Math.floor(Math.random() * 3);

    return choices[index];
};


let humanScore=0;
let computerScore=0;
const humanDisplay=document.querySelector("#humanScore");
const computerDisplay=document.querySelector("#computerScore");

const fStone=()=>{
    const choice=computerChoice();
if(choice=="paper"){
humanScore--;
computerScore++;
if(humanScore<0){
    humanScore=0;
}
if(computerScore<0){
    computerScore=0;
}
humanDisplay.innerText=humanScore;
computerDisplay.innerText=computerScore;
}
else if(choice=="scissors"){
    humanScore++;
    computerScore--;
    if(humanScore<0){
    humanScore=0;
}
if(computerScore<0){
    computerScore=0;
}
    humanDisplay.innerText=humanScore;
computerDisplay.innerText=computerScore;
}
     
else{
    return;
}
}
const fPaper=()=>{
    const choice=computerChoice();
    if(choice=="stone"){
humanScore++;
computerScore--;
if(humanScore<0){
    humanScore=0;
}
if(computerScore<0){
    computerScore=0;
}
humanDisplay.innerText=humanScore;
computerDisplay.innerText=computerScore;
}
else if(choice=="scissors"){
    humanScore--;
    computerScore++;
    if(humanScore<0){
    humanScore=0;
}
if(computerScore<0){
    computerScore=0;
}
humanDisplay.innerText=humanScore;
computerDisplay.innerText=computerScore;
}
     
else{
    return;
}
}
const fscissors=()=>{
    const choice=computerChoice();
    if(choice=="paper"){
humanScore++;
computerScore--;
if(humanScore<0){
    humanScore=0;
}
if(computerScore<0){
    computerScore=0;
}
humanDisplay.innerText=humanScore;
computerDisplay.innerText=computerScore;
}
else if(choice=="stone"){
    humanScore--;
    computerScore++;
    if(humanScore<0){
    humanScore=0;
}
if(computerScore<0){
    computerScore=0;
}
    humanDisplay.innerText=humanScore;
computerDisplay.innerText=computerScore;
}
     
else{
    return;
}
}
stone.addEventListener("click",fStone);
let paper=document.querySelector("#paper");
paper.addEventListener("click",fPaper);
let scissors=document.querySelector("#sc");
scissors.addEventListener("click",fscissors);
