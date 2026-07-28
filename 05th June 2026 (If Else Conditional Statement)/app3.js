if (false){
    console.log(" IF - BLOCK ");
}
else if(!true){
    console.log(" ELSE IF - BLOCK 1 ");
}
else if(!false){// True, code enters this block
    if(!true){ // False (!true is false)
        console.log(" INSIDE BLOCK 2 ");
    }
    else {
        console.log(" ELSE  INSIDE BLOCK 2 ");// Executes
    }
    console.log(" ELSE IF BLOCK 2 ");// Executes
    
}
// if (true){
//     console.log(" IF - BLOCK ");
// }
else {
    console.log(" ELSE BLOCK ");
}