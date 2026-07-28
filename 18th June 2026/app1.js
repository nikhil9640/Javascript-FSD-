// x = 234511
// y = 10
// // console.log(x%10);
// for (i = 1; i <= 6; i++) {
//     if (i == 1){
//         console.log(parseInt ((x % 10 ** i) / 1));

//     }
//     else {
//         console.log(parseInt ((x % 10 ** i) / y));
//         y = y * 10;
//     }
// }

// x = 234511
// y = 10
// sum = 0
// for (i = 1; i <= 6; i++) {
//     if (i == 1){
//         console.log(parseInt ((x % 10 ** i) / 1));

//     }
//     else {

//         z = parseInt ((x % 10 ** i) / y);
//         y = y * 10;
//         if (i % 2 == 0){
//             sum += z
//         }
//     }
// }
// console.log(sum);

// x = 876543
// y = 10
// sum = 0
// for (i = 1; i <= 6; i++) {
//     if (i == 1){
//         parseInt ((x % 10 ** i) / 1);

//     }
//     else {

//         z = parseInt ((x % 10 ** i) / y);
//         y = y * 10;
//         if (i % 2 == 0){
//             sum += z
//         }
//     }
// }
// console.log(sum);


// x = 876543
// y = 10
// sum = 0
// for (i = 1; i <= 6; i++) {
//     if (i == 1){
//         sum += parseInt ((x % 10 ** i) / 1);

//     }
//     else {

//         z = parseInt ((x % 10 ** i) / y);
//         y = y * 10;
//         if (i % 2 != 0){
//             sum += z
//         }
//     }
// }
// console.log(sum);

// x = 1009006
// y = 10
// maxNumber = 0
// for (i = 1; i <= 6; i++) {
//     if (i == 1){
//         z = parseInt ((x % 10 ** i) / 1);
//         if (z > maxNumber){
//             maxNumber = z

//         }

//     }
//     else {

//         z = parseInt ((x % 10 ** i) / y);
//         y = y * 10;
//         if (z > maxNumber){
//             maxNumber = z
//         }
//     }
// }
// console.log(maxNumber);

x = 1009006
y = 10
maxNumber = 0
for (i = 1; i <= 6; i++) {
    if (i == 1){
        z = parseInt ((x % 10 ** i) / 1);
        if (z > maxNumber){
            maxNumber = z

        }

    }
    else {

        z = parseInt ((x % 10 ** i) / y);
        y = y * 10;
        if (z > maxNumber){
            maxNumber = z
        }
    }
}
console.log(maxNumber);