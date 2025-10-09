//opgave 02 - Startup name generator

// step 1: her definerer jeg funktionen
function getStartupName() {

//her indsætter jeg mine to arrays med first og last names

    const firstNames = ["Freja", "Alma", "Sofie", "Laura", "Elias", "Noah", "William", "Nicoline", "Lucas", "Malte", "Anton", "Emil"];
    const lastNames = ["Jensen", "Nielsen", "Hansen", "Pedersen", "Christensen", "Madsen", "Andersen", "Larsen"];

//jeg vil gerne finde et tilfædligt index nummer for hvert array, men fordi jeg i princippet ikke ved hvor mange elementer hvert array indeholde,  benytter jeg mig af .length
// derudover opretter jeg dem som to nye variabler og kalder dem randomIndex1/2, fordi jeg tilgå dem senere

    const randomIndex1 = Math.floor(Math.random() * firstNames.length) //jeg fandt denne syntax ved hjælp af AI
    const randomIndex2 = Math.floor(Math.random() * lastNames.length) //jeg fandt denne syntax ved hjælp af AI

// fordi der i opgaven står at man skal hente et tilfældigt navn fra hver array, opretter jeg igen to nye varibaler, som skal indeholde et navn fra hver array

    const firstName = firstNames[7]; // denne syntax har jeg også fra AI
    const lastName = lastNames[6]; // denne syntax har jeg også fra AI

// nu vil jeg retunerer dem og hiver fat i variabler overnover og kombinerer dem

    return `Your name could be ${firstName} ${lastName}`;
}

// nu kalder jeg funktionen

console.log(getStartupName());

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










// 04 - Student Grades Analysis

// Step 1 - level 1

// Opret array med 10 karakterer (0–100)
let gradeList = [85, 92, 78, 95, 95, 88, 72, 54, 81, 67];

let sum_grades = 0;

// Step 2 - level 1

// Log hvor mange karakterer der er
console.log(`There are ${gradeList.length} grades in the class`);

// Step 3 - level 2

for (let i = 0; i < gradeList.length; i++){
    if (gradeList[i] >= 90){
        console.log(`${gradeList[i]}: A`)
    }else if (gradeList[i] >= 80){
        console.log(`${gradeList[i]}: B`)
    }else if (gradeList[i] >= 70){
        console.log(`${gradeList[i]}: C`)
    }else if (gradeList[i] >= 60){
        console.log(`${gradeList[i]}: D`)
    }else{
        console.log(`${gradeList[i]}: E`)
    }
}

//Step 4 - level 2

// Gennemløb alle karakterer, log kategori og læg til sum

for (let i = 0; i < gradeList.length; i++) {
    sum_grades += gradeList [i]; //plus karakter med næste karakter
}

let avg_grade = sum_grades/gradeList.length;

if (avg_grade >= 90) {
    console.log('class performance is Excellent')
} else if (avg_grade >= 80 && avg_grade <= 89) {
    console.log('class performance is Good')
} else if (avg_grade >= 70 && avg_grade <= 79) {
    console.log('class performance is Satisfactory')
} else {
    console.log('class performance is Needs Improvement')
}

let max_grade = Math.max(...gradeList);
let min_grade = Math.min(...gradeList);

function getGradeCatecory (grade){
    if (grade >= 90){
        return 'A'
    } else if (grade >= 80 && grade <= 89){
        return 'B'
    } else if (grade >= 70 && grade <= 79){
        return 'C'
    } else if (grade >= 60 && grade <= 69){
        return 'D'
    } else{
        return 'F'
    }


}

// Log alt samlet
console.log(`Highest Grade: ${max_grade} (${getGradeCatecory(max_grade)})`);
console.log(`Lowest Grade: ${min_grade} (${getGradeCatecory(min_grade)})`);
console.log(`Average Grade: ${avg_grade}`);

