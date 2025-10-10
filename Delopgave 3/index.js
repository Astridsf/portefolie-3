//opgave 03 - Treasure Hunter

//step 1.1 --> opretter mit array
const island = ['T', '-', 'T', 'T', '-'];

//step 2.1 --> tilføjes først til step 2. Den fungerer som tæller --> tæller skatte
let treasureFound = 0;

//step 1.2
console.log(`There are ${island.length} moves in the island`);
console.log("") //note: linjeskift

//step 2.2
/*Kildehenvisning:
https://www.w3schools.com/js/js_loop_for.asp
https://www.w3schools.com/js/js_if_else.asp*/

for (let i = 0; i < island.length; i++) {
    const currenMove = island[i];   //note: hent nuværende felt
    const isTreasureFound = currenMove === 'T';   //note: finder ud om der er en skat på feltet
    if (isTreasureFound) {
        console.log(`Treasure found at move ${i + 1}`);
        treasureFound++;    //note: tæller op hvis der bliver fundet en skat
    } else {
        console.log('No treasure found');
    }
}

//step 3
console.log(`\nThere were ${treasureFound} treasures in the island`); //note: \n, betyder linjeskift. i dette tilfælde er den placeret forrest


