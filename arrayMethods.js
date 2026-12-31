//arrayMethods.js : JavaScript programs using different array methods instead of loops.

//Use push() to add elements into an array

let strArray = ["Microsoft","Google","Wipro","Ericson","Virtusa","WPP"]
console.log(`The return value of push operation is ${strArray.push("Cognizant")}`)
console.log(`Array after push operation is ${strArray}`)

//Use pop() to remove the last element
console.log(`The return value of pop operation is ${strArray.pop()}`)
console.log(`Array after pop operation is ${strArray}`)

//Use shift() to remove the first element
console.log(`The return value of shift operation is ${strArray.shift()}`)
console.log(`Array after shift operation is ${strArray}`)

//Use unshift() to add an element at the beginning

console.log(`The return value of unshift operation is ${strArray.unshift("Walmart")}`)
console.log(`Array after unshift operation is ${strArray}`)

//Use includes() to check whether an element exists
console.log(`Existence of the value "Wipro" is ${strArray.includes("Wipro")}`)
console.log(`Existence of the value "TCS" is ${strArray.includes("TCS")}`)

//Use indexOf() to find the position of an element
console.log(`The position of the string "Google" is ${strArray.indexOf("Google")}`)
console.log(`The position of the string "Infosys" is ${strArray.indexOf("Infosys")}`)

//Use join() to convert array into string

let sArray = ['T','E','S','T','L','E','A','F']
console.log(`After converting an array into string is ${sArray.join("")}`)

//Use reverse() to reverse the array

let revArray = sArray.reverse()
console.log(`After reversing the character array, the array is ${revArray}`)

let intArray = [1,4,7,6,3,8]
console.log(`After reversing the integer array, the array is ${intArray.reverse()}`)

//Use sort() to sort the array

console.log(`After sorting the string array, the array is ${sArray.sort()}`)
console.log(`After sorting the integer array, the array is ${intArray.sort()}`)