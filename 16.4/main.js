function isEven(number){
    if (number % 2 === 0){
        return true;
    } else {
        return false;
    }
}

let userInput = prompt('Nhập vào một số nguyên bất kì');
let num = parseInt(userInput);

let checkResult = isEven(num);

if ( checkResult === true) {
    alert("Số "+ num +" là số chẵn")
} else {
    alert("Số "+ num +" là số lẻ")
}