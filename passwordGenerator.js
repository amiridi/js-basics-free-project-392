const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SPECIAL = "!@#$%^&*";

const nextRandom = (number) => (16807 * number) % 2147483647;

function checkPassword(password) {
    let mark = 0;
    let text = "";
    let hasSpecial = /[!@#$%^&*]/.test(password);
    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasDigit = /\d/.test(password);
    
    if (password.length >= 8 ) mark = 1;
    if (hasSpecial)  mark += 1;
    if (hasUpper)  mark += 1;
    if (hasLower)  mark += 1;
    if (hasDigit)  mark += 1;
    
    switch (mark) {
        case 0:
        case 1:
        case 2: 
            text = "Слабый пароль";
            break;
        case 3:
            text = "Средний пароль";
            break;
        case 4:
            text = "Надёжный пароль";
            break;
        case 5:   
        text = "Очень надёжный пароль";
            break;         

    }
    return `${text} (оценка ${mark} из пяти)`
}



function generatePassword(length, seed, options = {}) {
let alphabet = LOWERCASE;
let result = "";
let index = 0;
// const nextRandom = (number) => (16807 * number) % 2147483647;
let current = seed;
const { useUppercase = true, useDigits = true, useSpecial = false } = options;
if (options.useUppercase) alphabet += UPPERCASE;
if (options.useDigits) alphabet += DIGITS;
if (options.useSpecial) alphabet += SPECIAL;
let len = alphabet.length;

if (length <=0 ) return "";

// console.log(alphabet);
for(let i=0;i < length; i++){
    current = nextRandom(current);
    index  = current % len;               
    result = result + alphabet[index];
    // console.log(alphabet[index]+" "+index);
}   
return result; 
}

export { generatePassword }
export { checkPassword }