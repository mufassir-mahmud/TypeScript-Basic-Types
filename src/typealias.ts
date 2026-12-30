type User = {
    id: number;
    name: {
        firstname: string;
        lastName: string;
    };
    contact: string;
    address: {
        division: string;
        city: string;
    }

}
const user1: User = {
    id: 123,
    name: {
        firstname: 'Mufassir',
        lastName: 'Mahmud'
    },
    contact: "01721886389",
    address: {
        division: 'Chattogram',
        city: 'Feni'
    }

}
console.log(user1);
const user2: User ={
 id: 456,
    name: {
        firstname: 'Hamidul',
        lastName: 'Masum'
    },
    contact: "01721886389",
    address: {
        division: 'Dhaka',
        city: 'Cumilla'
    }

}
console.log(user2);
type IsAdmin = boolean;
const isAdmin : IsAdmin = false;
console.log(isAdmin);
type AddFunc = (num1: number, num2: number) => number
const add : AddFunc= (num1, num2)  => num1+num2;
console.log(add(3,3));