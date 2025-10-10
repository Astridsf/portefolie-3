// 04 - Student Grades Analysis

// Step 1.1 Opret array med 10 karakterer (0–100)
let gradeList = [85, 92, 78, 95, 95, 88, 72, 54, 81, 67];

//step 4.1
let sum_grades = 0;

// Step 2 Log hvor mange karakterer der er
console.log(`There are ${gradeList.length} grades in the class`);
console.log("")//note: linjeskift 

// Step 3
/*Kildehenvisning:
https://www.w3schools.com/js/js_loop_for.asp
https://www.w3schools.com/js/js_if_else.asp*/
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

//Step 4.2 Gennemløb alle karakterer, log performance og læg til sum
for (let i = 0; i < gradeList.length; i++) {
    sum_grades += gradeList [i]; //note: plusser nuværende karakter med næste karakter
}

let avg_grade = sum_grades/gradeList.length;

if (avg_grade >= 90) {
    console.log('class performance is Excellent')
} else if (avg_grade >= 80) {
    console.log('class performance is Good')
} else if (avg_grade >= 70) {
    console.log('class performance is Satisfactory')
} else {
    console.log('class performance is Needs Improvement')
}

//skal der være en log her??

//Step 5
/*Kildehenvisning:
https://www.w3schools.com/js/js_math.asp
https://www.w3schools.com/js/js_math_reference.asp*/
let max_grade = Math.max(...gradeList);
let min_grade = Math.min(...gradeList);

//Step 6
function getGradeCatecory (grade){
    if (grade >= 90){
        return 'A';
    } else if (grade >= 80){
        return 'B';
    } else if (grade >= 70){
        return 'C';
    } else if (grade >= 60){
        return 'D';
    } else{
        return 'F';
    }
}

//Step 7 - Log alt samlet
console.log(`Highest Grade: ${max_grade} (${getGradeCatecory(max_grade)})`);
console.log(`Lowest Grade: ${min_grade} (${getGradeCatecory(min_grade)})`);
console.log(`Average Grade: ${avg_grade}`);

