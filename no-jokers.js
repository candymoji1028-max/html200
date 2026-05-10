//Create an array with two arrays inside of it
//The first is the four suits of cards
//The second is the name of each card "ace", "one"..."king"
let cards = [['Hearts', 'Diamonds', 'Clubs', 'Spades'], 
             ['Ace', 'Two', 'Three', 'Four', 'Five', 
              'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Jack', 'Queen', 'King']];

//Loop through and console them in order
for (let i = 0; i < cards[0].length; i++) {
  for (let j = 0; j < cards[1].length; j++) {
    console.log(cards[1][j] + " of " + cards[0][i]);
  }
}



             