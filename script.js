const stringLength = document.getElementById("stringLength");
const upperCb = document.getElementById("upperCb");
const lowerCb = document.getElementById("lowerCb");
const numbersCb = document.getElementById("numbersCb");
const symbolsCb = document.getElementById("symbolsCb");
const stringDisplay = document.getElementById("stringDisplay");
stringDisplay.textContent = "[Password Goes Here}";

function generatePassword(stringLength, upperCb, lowerCb, numbersCb, symbolsCb) {
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%,.<>/?`~^&*()-_+=";

    let includedChars = "";
    let password = "";
    
    includedChars += upperCb.checked ? uppercaseChars : "";
    includedChars += lowerCb.checked ? lowercaseChars : "";
    includedChars += numbersCb.checked ? numberChars : "";
    includedChars += symbolsCb.checked ? symbolChars : "";

    if(stringLength.value > 64) {
        stringDisplay.textContent = "password cannot be 65 or more charachters";
      return;
    }
    else if(stringLength.value < 8) {
        stringDisplay.textContent = "password cannot be 7 or less charachters";
      return;
    }
    else if(includedChars.length ===  0) {
        stringDisplay.textContent = "at least 1 set of charachters must be selected";
      return;
    }
     for(let i = 0; i < stringLength.value; i++) {
        const randomIndex = Math.floor(Math.random() * includedChars.length);
        password += includedChars[randomIndex];
  }

   

    stringDisplay.textContent = password;

}

