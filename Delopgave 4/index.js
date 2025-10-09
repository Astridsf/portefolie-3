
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

