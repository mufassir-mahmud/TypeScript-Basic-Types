// Spread In Array
const friends : string[] = ['Fuad'];
const schlFriends : string[] = ['Mehedi', 'Topu'];
const clgFriends: string[] = ['MehediCum', 'Arman'];
const uniFriends: string[] = ['Sohan', 'Hamid']
friends.push(...schlFriends)
friends.push(...clgFriends)
friends.push(...uniFriends)
console.log(friends);

const user = {
    name: 'Mufassir',
    id: "2024000010058"
}
const otherInfo = {
    department: 'CSE',
    batch: 19
}

const studentInfo = {...user, ...otherInfo};
console.log(studentInfo);
const sendInvitation = (...friends: string[]) =>{
friends.forEach((friend: string) =>{
    console.log(`Send Invitaion to ${friend}`);
})
}
sendInvitation("Fuad", "Topu", "Hamid", "Arman")