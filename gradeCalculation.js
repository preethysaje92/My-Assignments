let score = 78
function gradeCalculation(){
switch (true) {
    case (score >=90 && score <=100):
        console.log("Grade is A");
        break;
    case (score >=80):
        console.log("Grade is B");
        break;
    case (score >=70):
        console.log("Grade is C");
        break;
    case (score >=60):
        console.log("Grade is D");
        break;
    default:
        console.log("Grade is E");
        break;
}
}
gradeCalculation(score)