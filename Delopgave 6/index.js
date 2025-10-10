//06 - Dice Rolling Championship

    //denne opgave lavede jeg i samarbejde med Nina Lind

//Step 1.1 - Player Setup
console.log("Welcome to the Dice Rolling Championship!");

//step 1.2
/*Kildehenvisning:
https://chatgpt.com/c/68e8e93e-cca4-8327-b8ed-8d39b321534e
https://www.w3schools.com/js/js_math_reference.asp
https://www.w3schools.com/js/js_random.asp*/
    //note: indikerer at vi vil have det vist i browser
let player1 = prompt("player 1 name:");
let player2 = prompt("player 2 name:");

console.log(`player1: ${player1}`);
console.log(`player2: ${player2}`);

//step 2
    //note: funktion der indikerer "slå" med terning"
function diceRoll () {
    return Math.floor(Math.random() * 6) + 1;
}

//step 3 - score opsætning for hver af spillerne
let total1 = 0;
let total2 = 0;

//step 4 - for loop der viser at spillet er 10 runder langt
for(let rounds = 1; rounds <= 10; rounds++) {
    console.log(`Rounds ${rounds}:`);

    /*note: player 1 slår:*/

    prompt(`${player1}, Press Enter to roll`);
    const roll1 = diceRoll();
    total1 += roll1;
    console.log(`${player1} rolled: ${roll1} (Total: ${total1})`);

    /*note: player 2 slår:*/

    prompt(`${player2}, Press Enter to roll`);
    const roll2 = diceRoll();
    total2 += roll2;
    console.log(`${player2} rolled: ${roll2} (Total: ${total2})`);
}
//step 5 - afslutning og final score for hver af spillerne
console.log("🎉 Game Over! 🎉")
console.log("Final Scores:")
console.log(`${player1}: ${total1}`)
console.log(`${player2}: ${total2}`)

//step 6 - viser hvem som er vinderen
if (total1 < total2){
    console.log(`${player1} wins the championship!`);
}else if (total2 < total1){
    console.log(`${player2} wins the championship!`);
} else {
    console.log('The championship ended in a draw!')
}





