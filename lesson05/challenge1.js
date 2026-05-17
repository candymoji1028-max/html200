//when users click the button it prompt to take a number, square it and display the result
function squareNumber() {
  
  let userInput = prompt('Enter a number');
  let number = Number(userInput);
  let result = number * number;

  alert(result);
}

//Extra challenge: take two numbers from the user and return the result of multiplying them together
function multiplyNumber() {
  let inputA = prompt('Enter the first number');
  let inputB = prompt('Enter the second number');
  let numA = Number(inputA);
  let numB = Number(inputB);
  let result = numA * numB;

  alert(result);
}