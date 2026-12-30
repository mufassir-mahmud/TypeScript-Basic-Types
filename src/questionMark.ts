// Ternary

const isMarriageEligable = (age: number) =>{
    const result = age >= 21 ? "Ready For Marriage" : "Not Ready For Marriage";
    console.log(result);
}
isMarriageEligable(20);
// nullish coalescing

const userTheme = "Dark Theme";
const selectedTheme = userTheme ?? 'Light Theme';
console.log(selectedTheme);