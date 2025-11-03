function generatePassword(length, lower, upper, number, symbol) {
  const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
  const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numberChars = '0123456789';
  const symbolChars = '!@#$%^&*()_+[]{}<>?/|';

  let allChars = '';
  if (lower) allChars += lowerChars;
  if (upper) allChars += upperChars;
  if (number) allChars += numberChars;
  if (symbol) allChars += symbolChars;
if (!length || length < 4 || length > 15) {
  alert("Please select a password length between 4 and 15 characters.");
  return;
}


  if (allChars.length === 0) return '';

  let password = '';
  for (let i = 0; i < length; i++) {
    const rand = Math.floor(Math.random() * allChars.length);
    password += allChars[rand];
  }
  return password;
}

document.getElementById('generateBtn').addEventListener('click', () => {
  const length = parseInt(document.getElementById('length').value);
  const lower = document.getElementById('lowercase').checked;
  const upper = document.getElementById('uppercase').checked;
  const number = document.getElementById('numbers').checked;
  const symbol = document.getElementById('symbols').checked;
  
  const password = generatePassword(length, lower, upper, number, symbol);
  document.getElementById('passwordDisplay').value = password;
});

document.getElementById('copyBtn').addEventListener('click', () => {
  const passwordField = document.getElementById('passwordDisplay');
  passwordField.select();
  document.execCommand('copy');
});
