//  변수 선언
let string = 'abcdefg';

string.toUpperCase();
console.log(string);  // 자기자신 변경x
string = string.toUpperCase();
console.log(string);