//Write a program that prints out the values of a deck of cards.
let suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
let values = ["Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King"];

let i = 0;

while (i < suits.length) {//i < 4, loop thru the list of suits
  let j = 0;
  
  while (j < values.length) {//j < 13, loop thru the list of values
    console.log(values[j] + " of " + suits[i]);
    j++;
  }
  
  i++;
}
