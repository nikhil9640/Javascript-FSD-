// x= 92345

// for (i = 1; i <= x; i++) {
//     if (i == 1){
//         console.log(parseInt((x % 10 ** i) / i))
//     }
//     else {
//         console.log(parseInt((x % 10 ** i) / ((10 ** i) /10)))
//     }
// }

// x= 1234

// for (i = 1; i <= 4; i++) {
//     if (i == 1){
//         console.log(parseInt((x % 10 ** i) / i))
//     }
//     else {
//         console.log(parseInt((x % 10 ** i) / ((10 ** i) /10)))
//     }
// }

// x= 1234
// sum = 0

// for (i = 1; i <= 4; i++) {
//     if (i == 1){
//         sum = sum + parseInt((x % 10 ** i) / i)
//     }
//     else {
//         sum = sum + parseInt((x % 10 ** i) / ((10 ** i) /10))
//     }
// }
// console.log(sum);

// x= 9234
// sum = 0

// for (i = 1; i <= 4; i++) {
//     if (i == 1){
//         sum = sum + parseInt((x % 10 ** i) / i)
//     }
//     else {
//         sum = sum + parseInt((x % 10 ** i) / ((10 ** i) /10))
//     }
// }
// console.log(sum);

// x= 8765
// sum = 0

// for (i = 1; i <= 4; i++) {
//     if (i == 1){
//         if(parseInt((x % 10 ** i) / i) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / i)
//         }
//     }
//     else {
//         if(parseInt((x % 10 ** i) / i) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / ((10 ** i) /10))
//         }
//     }
// }
// console.log(sum);

// x= 6666
// sum = 0

// for (i = 1; i <= 4; i++) {
//     if (i == 1){
//         if(parseInt((x % 10 ** i) / i) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / i)
//         }
//     }
//     else {
//         if ((parseInt((x % 10 ** i) / ((10 ** i) / 10))) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / ((10 ** i) /10))
//         }
//     }
// }
// console.log(sum);

// x= 8765
// sum = 0

// for (i = 1; i <= 4; i++) {
//     if (i == 1){
//         if(parseInt((x % 10 ** i) / i) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / i)
//         }
//     }
//     else {
//         if ((parseInt((x % 10 ** i) / ((10 ** i) / 10))) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / ((10 ** i) /10))
//         }
//     }
// }
// console.log(sum);


// x= 2000
// sum = 0

// for (i = 1; i <= 4; i++) {
//     if (i == 1){
//         if(parseInt((x % 10 ** i) / i) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / i)
//         }
//     }
//     else {
//         if ((parseInt((x % 10 ** i) / ((10 ** i) / 10))) % 2 == 0){
//             sum = sum + parseInt((x % 10 ** i) / ((10 ** i) /10))
//         }
//     }
// }
// console.log(sum);

// x= 123

// console.log(parseInt((x % 10000) / 1000));
// console.log(parseInt((x % 100000) / 10000));
// console.log(parseInt((x % 1000000) / 100000));


x= 1234
sum = 0
length = 0

for (i = 1; i <= 4; i++) {
    if (i == 1){
        if(parseInt((x % 10 ** i) / i) % 2 == 0){
            sum = sum + parseInt((x % 10 ** i) / i)
        }
        length+= 1
    }
    else {
        if ((parseInt((x % 10 ** i) / ((10 ** i) / 10))) % 2 == 0){
            sum = sum + parseInt((x % 10 ** i) / ((10 ** i) /10))
        }
        length+= 1
    }
}
console.log(sum);
