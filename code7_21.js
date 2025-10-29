// 배열 선언
let array = [{
    name: '고구마',
    price: 1000
},{
    name: '감자',
    price: 500
},{
    name: '바나나',
    price: 1500
}];

// 배열의 요소 꺼내기
let popped = array.pop();
console.log('- 배열레서 꺼낸 요소');
console.log(popped);
console.log('- pop() 메소드를 호출한 이후의 배열');
console.log(array);

// 배열에 요소 넣기
array.push(popped);
array.push({
    name: '사과',
    price: 2000
});
console.log('- push() 메소드를 호출한 이후의 배열');
console.log(array);

let arrayA = ['고구마', '감자', '바나나'];
arrayA.sort();
console.log('- 문자열로 정렬');
console.log(arrayA);
console.log();
console.log('- 문자열로 정렬(역순)');
console.log(arrayA.reverse());
console.log();

// 객체 내부의 숫자로 정렬하고 출력
array.sort((itemA, itemB) => {
    return itemA.price - itemB.price;
});

console.log('- 객체의 내부의 숫자로 정렬')
console.log(array);
console.log();

// 객체 내부의 문자열로 정렬하고 출력
array.sort((itemA, itemB) => {
    if (itemA.name < itemB.name){
        return -1;
    } else if (itemA.name > itemB.name){
        return 1;
    } else {
        return 0;
    }
});
console.log('- 객체 내부의 문자열로 정렬')
console.log(array);

