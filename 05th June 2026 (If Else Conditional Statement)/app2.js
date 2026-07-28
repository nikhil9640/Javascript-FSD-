if (false){
    console.log(" IF - BLOCK ");
}
else if(!true){ // Evaluates to false
    console.log(" ELSE IF - BLOCK 1 ");
}
else if(!false){ // Evaluates to true (!false is true)
    // Nested if-else structure inside the block
    if(true){
        console.log(" INSIDE BLOCK 2 ");// Executes
    }
    else {
        console.log(" ELSE  INSIDE BLOCK 2 ");
    }
    console.log(" ELSE IF BLOCK 2 ");// Executes after the nested structure closes
}
// Note: The stray 'else' block was removed because commenting out the 'if' above it broke the syntax.
// if (true){
//     console.log(" IF - BLOCK ");
// }
else {
    console.log(" ELSE BLOCK ");
}