// number = 2222
// sum = 0
// y = 10
// for (i = 1; i <= 4; i++) {
//     if (i == 1) {
//         sum += parseInt((number % 10) / 1)
        
//     } else {
//         sum += parseInt((number % 10 ** i) / y)
//         y *= 10        
//     }
// }
// console.log(sum);

// number1 = 3333
// sum1 = 0
// y = 10
// for (i = 1; i <= 4; i++) {
//     if (i == 1) {
//         sum1 += parseInt((number1 % 10) / 1)
        
//     } else {
//         sum1 += parseInt((number1 % 10 ** i) / y)
//         y *= 10        
//     }
// }
// console.log(sum1);



// function sumOfNumbers(x) {
//     number = x
//     sum = 0
//     y = 10
//     for (i = 1; i <= 4; i++) {
//         if (i == 1) {
//             sum += parseInt((number % 10) / 1)
//         } else {
//             sum += parseInt((number % 10 ** i) / y)
//             y *= 10        
//         }
//     }
//     console.log(sum);
// }
// sumOfNumbers(1111);
// sumOfNumbers(2222);
// sumOfNumbers(3333);
// sumOfNumbers(4444);
// sumOfNumbers(5555);
// sumOfNumbers(6666);
// sumOfNumbers(7777);
// sumOfNumbers(8888);
// sumOfNumbers(9999);

function sumOfNumbers(x) {
    number = x
    sum = 0
    y = 10
    for (i = 1; i <= 4; i++) {
        if (i == 1) {
            sum += parseInt((number % 10) / 1)
        } else {
            sum += parseInt((number % 10 ** i) / y)
            y *= 10        
        }
    }
    // console.log(sum);
    return sum;
}
x = sumOfNumbers(2222);
console.log(x);
y = sumOfNumbers(3333);
console.log(y);

z = sumOfNumbers(4444);
console.log(z);
