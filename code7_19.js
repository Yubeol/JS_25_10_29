// 현제 시간
let date = new Date();

console.log(date);
console.log(date.toLocaleDateString('ko-KR'));

// 시간 더하기
date.setFullYear(date.getFullYear() + 1);
date.setMonth(date.getMonth() + 11);
date.setDate(date.getDate() + 3);

console.log(date);

// 변수 선언
let now = new Date();
let before = new Date('November 14, 2000');

// 시간 간격 구하기
let interval = now.getTime() - before.getTime();
interval = Math.floor(interval / (1000 * 60 * 60 * 24));

console.log(`태어나고 ${interval}일 지났습니다.`)
