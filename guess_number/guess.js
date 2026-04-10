let gameResult = document.getElementById("gameResult");
let randomNumber = Math.ceil(Math.random() * 100);
console.log(randomNumber);
let gameRe;
function checkGuess(){
    let userInput = parseInt(document.getElementById("userInput").value);
    if (userInput === randomNumber) {
        gameRe="you have won the game";
        gameResult.textContent=gameRe;
        gameResult.style.backgroundColor="green";
    } else if (userInput > randomNumber) {
        gameRe="no your number is too big";
        gameResult.textContent=gameRe;
        gameResult.style.backgroundColor="red";
    } else if (userInput < randomNumber) {
        gameRe="no your number is too low";
        gameResult.textContent=gameRe;
        gameResult.style.backgroundColor="red";
    }
}