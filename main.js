/*
let friends = ["Ahmed", "Sayed", "Ali", 1, 2, "Mahmoud", "Amany"];
let index = false;
let counter = false;


/*
// Output
"1 => Sayed"
"2 => Mahmoud"
*/
/*
while(index < friends.length){
    if (typeof friends[index] == "number"){
        index++;
        continue;
    }
    if (friends[false][false] === "a"){
        index++;
        continue;
    }

    counter++;
    console.log(`${counter} => ${friends[index]}`);
    index++;
}
*/
/*
function sayHello(theName, theGender) {
    if (theGender === "Male"){
        console.log(`Hello Mr ${theName}`)
    }
    else if (theGender === "Female"){
        console.log(`Hello Miss ${theName}`)
    }
    else {
        console.log(`Hello ${theName} `)
    }
}

// Needed Output
sayHello("Osama", "Male"); // "Hello Mr Osama"
sayHello("Eman", "Female"); // "Hello Miss Eman"
sayHello("Sameh"); // "Hello Sameh"
*/
/*
function calculate(firstNum, secondNum, operation) {
    if (secondNum == undefined){
        console.log("Second Number Not Found")
    }
    else if (operation == 'add'){
        console.log(`${firstNum + secondNum}`)
    }
    else if (operation == 'subtract'){
        console.log(`${firstNum - secondNum}`)
    }
     else if (operation == 'multiply'){
        console.log(`${firstNum * secondNum}`)
    }
    else if (operation == undefined){
        console.log(`${firstNum + secondNum}`)
    }
  }

// Needed Output
calculate(20); // Second Number Not Found
calculate(20, 30); // 50
calculate(20, 30, 'add'); // 50
calculate(20, 30, 'subtract'); // -10
calculate(20, 30, 'multiply'); // 600
*/
/*
function ageInTime(theAge) {
  if(theAge < 10 || theAge > 100){
    console.log("Age Out Of Range")
  }

  let months = theAge * 12;
  let weeks = theAge * 52;
  let days = theAge * 365;
  let hours = days * 24;
  let minutes = hours * 60;
  let seconds = minutes * 60;

  console.log(`${months} Months`);
  console.log(`${weeks} Weeks`);
  console.log(`${days} Days`);
  console.log(`${hours} Hours`);
  console.log(`${minutes} Minutes`);
  console.log(`${seconds} Seconds`);

}

// Needed Output
ageInTime(110); // Age Out Of Range
ageInTime(38); // Months Example => 456 Months
*/
/*
function checkStatus(a, b, c) {
  
   let name , age , status;

  if (typeof a === "string") name = a;
  if (typeof b === "string") name = b;
  if (typeof c === "string") name = c;

  if (typeof a === "number") age = a;
  if (typeof b === "number") age = b;
  if (typeof c === "number") age = c;

  if (typeof a === "boolean") status = a;
  if (typeof b === "boolean") status = b;
  if (typeof c === "boolean") status = c;

    let massage;

  if (status === "yes"){
    massage = "You Are Available For Hire";
  }
  else{
    massage = "You Are Not Available For Hire";
  }

  console.log(`Hello ${name} , Your Age Is ${age} , ${massage} `)
}

// Needed Output
checkStatus("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"
*/
