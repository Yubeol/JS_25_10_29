// 변수 선언
let string = 'Hello World';

// 메소드 활용(메소드 체이닝)
string = string.toUpperCase();
string = string.replace(' ', '|');
let array = string.split('|');

console.log(string);
console.log(array);

// 메소드 체이닝 : 객체를 연결하여 사용
let string1 = 'Hello World';
let array1 = string1.toUpperCase().replace(' ','|').split('|');

console.log(string1);
console.log(array1);