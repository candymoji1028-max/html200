///Declare a first name, a last name, an age and a variable that is 16.
let firstName = "Pat";
let lastName = "Sri";
let age = 20;
let drivingAge = 16;

if (age >= drivingAge) { // compare the driver's age with the driving age
  let yearsDriven = age - drivingAge; // calculate years of driving
  console.log(firstName + " " + lastName + " can drive and has driven for " + yearsDriven + " years.");
} else { // If they are too young, log a countdown from 5
  console.log(firstName + " " + lastName + " is too young to drive. Countdown:");
  for (let i = 5; i > 0; i--) {
    console.log(i);
  }
}


