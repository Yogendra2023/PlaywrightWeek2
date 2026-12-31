//callBack.js : Javascript program to understand the callback function

// Declare a global variable
let browser = "Chrome";

// Create a function that accepts a callback
function checkBrowserVersion(callback) {

  setTimeout(() => {
    callback(browser)
  }, 2000)

}

// Create a callback function
function displayBrowserVersion(browserName) {
  console.log(`Browser version: ${browserName}`);
}

// Call the function
checkBrowserVersion(displayBrowserVersion);