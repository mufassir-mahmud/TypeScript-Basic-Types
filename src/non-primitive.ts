// Non-Primitive TS
let bazarList : string[] = ['eggs', 'milks', 'sugar']
console.log(bazarList);

let mixxed : (string | number | boolean)[]= ['eggs', 12, 'milks', 2, 'sugar', 1, true]
mixxed.push(false)
console.log(mixxed);

let coordinates : [number,number] = [20,20];
console.log(coordinates);
let destinations : [string,string,number] = ['Dhaka', 'Coxbazar', 12]
console.log(destinations);