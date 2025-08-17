// map 
// does return a new array
// does not change size of original array
// uses values from original array when making new one


const people = [
    { name: 'zubair' , age:22, position: 'developer'},
    { name: 'ibrahim' , age:21, position: 'developer'},
    { name: 'faheem' , age:22, position: 'developer'}       
]


const age = people.map(function(person){
    return person.age + 20;
})
console.log(age)
const newpeople = people.map(function(person){
    return{
        firstname: person.name.toUpperCase(),
        oldage: person.age + 20,
    }
});
console.log(newpeople)
const homepage = people.map(function(person){
    return `<h1>my name is ${person.name} and my age is ${person.age} and my profession is ${person.position}</h1>` 
})
document.body.innerHTML = homepage.join('');
// console.log(homepage)
















// const person = {
//             name:'zubair',
//             student:'ubit'
// }
// // now simple apply for of loop on it
// for(const key of person){
//     console.log(key)
// }
