//opgave 02 - Startup name generator

// step 1

    //define function
function getStartupName() {

    //her indsætter jeg mine to arrays med first og last names
    const firstNames = ["Freja", "Alma", "Sofie", "Laura", "Elias", "Noah", "William", "Nicoline", "Lucas", "Malte", "Anton", "Emil"];
    const lastNames = ["Jensen", "Nielsen", "Hansen", "Pedersen", "Christensen", "Madsen", "Andersen", "Larsen"];

//step 2.1

    //opretter to ny variabler, Kildehenvisning: https://chatgpt.com/c/68e8af6d-4630-832c-b906-663750eb63bc
    const randomFirstName = Math.floor(Math.random() * firstNames.length);
    const randomLastName = Math.floor(Math.random() * lastNames.length);

//step 2.2

    //return the new startup name with the two words
    const firstName = firstNames[randomFirstName];
    const lastName = lastNames[randomLastName];

//step 2.3

    // return name
    return `Your name could be ${firstName} ${lastName}`;
}

console.log(getStartupName());

