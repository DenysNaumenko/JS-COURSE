"use strict";
//alert('Hello');
// const result = confirm('Are you here?')
// console.log(result);

// const answer = +prompt('Вам есть 18?','18');
// console.log(answer+5);

const answers = [];
// answers[0] = prompt('What is your firstname?','');
// answers[1] = prompt('What is your surname?','');
// answers[2] = prompt('How old are you?','');

console.log(typeof(answers));
//интерполяция
const category = 'toys';
console.log(`https://someurl.com/${category}/5`);

const user = 'Den';
alert(`Hello,${user}`);
//операторs

console.log(4  + '- object');
//унарный плюс + который ставится перед аргументом

//инкримент дикримент

let incr = 10,
    decr = 10;

    // incr++;
    // decr--;

    console.log(incr++);
    console.log(decr--);

    console.log(5%2);

    console.log(2*4 === '8');

//! отрицание
const isChecked = false;
      isClose = !false;

      console.log(isChecked || isClose);

console.log(2+2*2 === 8);      