//stringMethods.js : Javascript program to understand the various string methods

//Given a string consisting of words and spaces, return the length of the last word in the string.

//Example 1
let str = "Hello World"
let splitstr = str.split(" ")
let lastwordlength = splitstr[splitstr.length-1].length
console.log(`The last word of the string is "${splitstr[splitstr.length-1]}" and its length is ${lastwordlength}`)

//Example 2
str = " fly me to the moon "
splitstr = str.trim().split(" ")
lastwordlength = splitstr[splitstr.length-1].length
console.log(`The last word of the string is "${splitstr[splitstr.length-1]}" and its length is ${lastwordlength}`)

//Example 3 - Function to check the given strings is anagram or not

function checkAnagram(string_1,string_2){

  //Split the given string into charcter array, sort it and again join the charcters in an array to get it a string
  let sortedstring_1 = string_1.split("").sort().join("")
  let sortedstring_2 = string_2.split("").sort().join("")
  // Compares the sorted strings and return true or false
  if(sortedstring_1===sortedstring_2){
    return true
  } else {
    return false
  }
}

//Prints the result by checking the given strings is an anagram or not
function getResultPrint(string_1, string_2) {

  let isAnagram = checkAnagram(string_1, string_2);

  if(isAnagram){
    console.log(`The given strings "${string_1}" and "${string_2}" is an anagram.`)
  } else {
    console.log(`The given strings "${string_1}" and "${string_2}" is not an anagram.`)
  }
}

//call the function with 2 words as an arguments
getResultPrint('listen', 'silent')
getResultPrint('hello', 'world')