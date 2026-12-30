const user = {
    id: 123,
    name: {
        firstName: 'Mufassir',
        lastName: 'Mahmud'
    },
    favColor: 'Crimson'
}

const {favColor: myFavColor, name: {lastName: familyName}} = user;
console.log(myFavColor,familyName);