// Normal Function
function addNormal(num1 : number,num2: number) : number {
    return num1+num2
}
console.log(addNormal(2,2));

// Arrow Function
const addArrow = (num1: number, num2: number) : number => num1 + num2;
console.log(addArrow(3,3));
// Method

const poorUser = {
    name: 'Mufassir',
    balance: 0,
    addBalance(value:number): number {
       const totalBalance = this.balance + value;
       this.balance = totalBalance
       return totalBalance 
    }
}
poorUser.addBalance(500);
console.log(poorUser);

const arr: number[] = [1,2,3]
const sqr: number[] = arr.map((elem: number) : number =>{
    return elem * elem
})
console.log(sqr);