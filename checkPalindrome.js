//checkPalindrome.js : Javascript program to check the given string is palindrome or not

let string = "Testleaf"
//let string = "madam"

let splittedString = string.split("") //Splits the string into a character array

let reverseArray = []

//Loop through all the characters and insert the characters starting from the end
for(let i=splittedString.length-1;i>=0;i--){
  reverseArray.push(splittedString[i])
}

//Convert the character array to a string with delimiter as empty to get it a reversed string
let reversedString = reverseArray.join('')

console.log(`The reversed string is : ${reversedString}`);

//function to check the string is palindrome or not
function palindromecheck(str,revStr){
  if(str===revStr){
    return true
  } else {
    return false
  }
}

//store the output of the function
let isPalindrome = palindromecheck(string,reversedString)

//Check the function output to display the given string is palindrome or not
if(isPalindrome){
  console.log(`The given string "${string}" is palindrome`)
} else {
  console.log(`The given string "${string}" is not a palindrome`)
}