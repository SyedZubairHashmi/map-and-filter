//filter
// does return a new array
// can manipulate the size of new array
// returns based on condition


const people = [
    { name: 'zubair' , age:22, position: 'developer', topic:'filter'},
    { name: 'ibrahim' , age:21, position: 'junir developer', topic:'filter'},
    { name: 'faheem' , age:23, position: 'senior developer', topic:'filter'}       
]

const youngPeople = people.filter(function(person){
    return person.age <= 22;

})
console.log(youngPeople)

const seniorDeveloper = people.filter(function(person){
        return person.position == 'senior developer';
})
console.log(seniorDeveloper)