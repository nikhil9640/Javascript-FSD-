if ((10 > 20) || (100 <= 100)){
    // (10 > 20) is false, but (100 <= 100) is true.
    // false || true evaluates to true.
    console.log(" IF - BLOCK "); // This will execute!
}
else if(!true){
    console.log(" ELSE IF - BLOCK 1 ");
}
else if(!false){
    if(!true){
        console.log(" INSIDE BLOCK 2 ");
    }
    else {
        console.log(" ELSE  INSIDE BLOCK 2 ");
    }
    console.log(" ELSE IF BLOCK 2 ");
    
}
// if (true){
//     console.log(" IF - BLOCK ");
// }
else {
    console.log(" ELSE BLOCK ");
}