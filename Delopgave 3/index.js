//opgave 03 - Treasure Hunter

const island = ['T', '-', 'T', 'T', '-'];
//inden jeg går i gang de forskellige steps, så opretter jeg en variabel, der kan ændres (let), som bruges til at tælle hvor mange skatte (T) jeg finder i mit array
// den bliver sat ligmed 0, fordi vi vil starte tælleren fra 0 fundne skatte
let treasureFound = 0;

//step 1
//jeg bruger .lenght, fordi jeg i princippet ikke ved hvor mange elementer mit array indeholder
console.log(`There are ${island.length} moves in the island`);
console.log(""); //laver mellemrum - har fra AI

//step 2
for (let i = 0; i < island.length; i++) { //i repræsenterer et felt/move på øen

    if (island[i] === 'T') { //bruger === --> bruges til at sammenligne to værdier --> sammenligner altså både værdi og type
        console.log(`Treasure found at move ${i + 1}`); //hvorfor 1?
        treasureFound++; //fra AI //hvorfor?
    } else {
        console.log("No treasure found");
    }
}

//step 3
console.log(""); //laver mellem rum - har fra AI
console.log(`there were ${treasureFound} treasures in the island`);


