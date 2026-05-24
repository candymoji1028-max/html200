//The user should see a prompt so they can type which action to perform.
//The user will have a list of 4 actions to choose from

let balance = 0;

while (true) {
  let choice = prompt(
    'Please choose an option:\n' +
    'W = Withdraw\n' +
    'D = Deposit\n' +
    'B = View Balance\n' +
    'Q = Quit'
  );

  //If prompt returns null when page load, skip the invalid message
  if (choice === null) {
    continue;
  }

  //If user enters empty input or space, show invalid message
  if (choice.trim() === "") {
    alert('Invalid option. Please enter one of these options: W, D, B, or Q');
    continue;
  }
  
  switch (choice) {
    //Withdraw
    //The user will be prompted again to enter an amount to withdraw. After withdrawing money, they should be able to type another option. --Challenge 1
    case 'W':
      let amountW = Number(prompt("Please enter an amount to withdraw:"));
      //negative balance? --Extra Challenge
      if (amountW > balance) {
        alert('Withdrawal denied. You cannot have a negative balance.');
        break;
      }
      //check if withdrawal will drop balance below $300 -- Extra Challenge
      if (balance - amountW < 300) {
        let confirmWithdraw = confirm('Warning: This withdrawal will leave your balance under $300.\nAre you sure you want to continue?');
        if (!confirmWithdraw) {
          break;
        }
      }
      //Process withdraw
      balance -= amountW;
      alert('You withdrew $' + amountW + '. New balance: $' + balance);

      break;
    
    //Deposit
    //The user will be prompted again to enter an amount to deposit. After depositing money, they should be able to type another option. --Challenge 1
    case 'D':
      let amountD = Number(prompt("Please enter an amount to deposit:"));
      //deposit more than $50,000? --Extra Challenge
      if (amountD > 50000) {
        alert('Deposit denied. Maximum deposit allowed is $50,000.');
        break;
      }
      //Process deposit
      balance += amountD;
      alert('You deposited $' + amountD + '. New balance: $' + balance);

      break;

    //View Balance
    //The user will see their balance. Afterwards, they should be able to type another option.
    case 'B':
      alert('Your current balance is: $' + balance);

        //The user should receive a warning to protect against low balances. --Extra Challenge
      if (balance < 300) {
        alert('Warning: Your current balance is below $300.');
      }
      break;
      
    //Quit
    //Immediately quits the program.
    case 'Q':
      alert('Closing the program');
      break;
    
    //Invalid option
    default:
      alert('Invalid option. Please enter one of these options: W, D, B, or Q');
  }

  if (choice === 'Q') {
    break;
  }
}
      
  
  

