//sumIntArray.js : JavaScript program to find the total sum of all numbers present in an array.

let intArray = [3,6,5,4,1,9]

let sum = 0
//Loop through each element in an array and add those numbers

for(let i = 0;i<intArray.length;i++){
    sum = sum + intArray[i]
}

console.log(`The sum of all the elements in an array is ${sum}`)