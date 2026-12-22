var secretNumber = 7;
var playerGuess = prompt("Guess a number");

// Compare Numbers
if (playerGuess == secretNumber) {

    console.log("You Won!");

} else if (playerGuess < secretNumber) {

    console.log("Try a Bigger Number");

} else {

    console.log("Try a Smaller Number");
}
var difference = Math.abs(secretNumber - playerGuess);
console.log("Secret Number:", secretNumber);
console.log("Your Guess:", playerGuess);
console.log("Difference:", difference);
