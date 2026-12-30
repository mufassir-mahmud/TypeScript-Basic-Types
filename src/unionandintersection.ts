type UserRole = 'admin' | 'user';

const getUserRole = (role : UserRole) =>{
    if(role === 'admin'){
        return console.log('Admin Dashboard');
    }else if(role === 'user'){
        return console.log('User Dashboard');
    }else{
        return console.log('Guest Dashboard');
    }
}
console.log(getUserRole("user"));

type Employee = {
    id: number;
    name: string;
    phone: string
}
type Manager = {
    designation: string;
    teamSize : number;
}
type EmployeedManager = Employee & Manager;
const MufassirMahmud: EmployeedManager = {
    id: 123,
    name: 'Mufassir Mahmud',
    phone: "01721886389",
    designation: 'manager',
    teamSize: 10
} 