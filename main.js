function calculateChange() {
  var amountDue = parseFloat(document.getElementById('amount-due').value);
  var amountReceived = parseFloat(document.getElementById('amount-received').value);

  var change = Math.round((amountReceived - amountDue) * 100);

  var dollars = Math.floor(change / 100);
  change = change % 100;

  var quarters = Math.floor(change / 25);
  change = change % 25;

  var dimes = Math.floor(change / 10);
  change = change % 10;

  var nickels = Math.floor(change / 5);
  change = change % 5;

  var pennies = change;

  document.getElementById('dollars-output').textContent = dollars;
  document.getElementById('quarters-output').textContent = quarters;
  document.getElementById('dimes-output').textContent = dimes;
  document.getElementById('nickels-output').textContent = nickels;
  document.getElementById('pennies-output').textContent = pennies;
}

document.getElementById('calculate-change').onclick = calculateChange;