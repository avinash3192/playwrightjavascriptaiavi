let studentArray = [ {name: 'Avi', age: 18, marks: 30 },
{name: 'Chavi', age: 19 , marks: 45},
{name: 'Vish', age: 20, marks: 85}]

console.log(studentArray);

//item => item.marks is an arrow function used as a callback inside filter()
const filteredArray = studentArray.filter(item=>item.marks>40);

console.log(filteredArray);

//Extracts only the name property.
const filteredArray1 = studentArray.map(item=>item.name);
console.log(filteredArray1);


const filteredArray2 = studentArray.filter(item=>item.marks>40).map(item=>item.name);
console.log(filteredArray2);

// Method	        Purpose	                                        Returns
// filter()	    Filters elements based on a condition	            New array
// map()	        Transforms each element	                        New array

const forEachArray = studentArray.forEach(item=>item.age>18);
// const forEachArray = studentArray.forEach(item => {
//     console.log(item.age > 18);
// });
console.log(`forEachArray ${forEachArray}`);

const findArray = studentArray.find(item=>item.age>18);
//You are getting findArray [object Object] because JavaScript converts an object to a string when you use it inside a template literal.
console.log(`findArray ${findArray}`);
//JSON.stringify() converts an object into a JSON string.
console.log(`findArray ${JSON.stringify(findArray)}`);
//- console.log() with comma-separated arguments displays objects in a readable format.
console.log("findArray", findArray);
console.log(`Name: ${findArray.name}`);
console.log(`Age: ${findArray.age}`);
console.log(`Marks: ${findArray.marks}`);


const someArray = studentArray.some(item=>item.age>18);
console.log(`someArray ${someArray}`);

const everyArray = studentArray.every(item=>item.age>18);
console.log(`everyArray ${everyArray}`);

const numbArray = [1,2,3,4,5,6,7,8]
const filtNumbArray = numbArray.filter(item=>item%2===0).map(item=>item)

console.log(filtNumbArray);





// // 1. Get odd numbers
// [1, 2, 3, 4, 5, 6, 7, 8]
//     .filter(item => item % 2 !== 0);

// // 2. Get even numbers and multiply each by 2
// [1, 2, 3, 4, 5, 6, 7, 8]
//     .filter(item => item % 2 === 0)
//     .map(item => item * 2);

// // 3. Get numbers greater than 4 and square them
// [1, 2, 3, 4, 5, 6, 7, 8]
//     .filter(item => item > 4)
//     .map(item => item * item);

const nameArrow = (a,b) => {
    console.log('Hi' , a , b);
    console.log('Hi' + a + b);
    console.log(`Hi ${a} , ${b}`);
    return a+b;
}

console.log(nameArrow(1,2));

let jobArray = [ {name: 'Avi', age: 18, sal: 30000 },
{name: 'Chavi', age: 19 , marks: 45000},
{name: 'Vish', age: 20, marks: 85000}]

let sortedArray = [];
let sortedArray1 = [];
let sortedArray2 = [];

jobArray.forEach(item=>{
    if(item.age>18){
        sortedArray.push(item);
        sortedArray1.push(item.name);
    }
})

jobArray.forEach(item=>sortedArray2.push(item));



console.log(sortedArray);
console.log(sortedArray1);
console.log(sortedArray2);