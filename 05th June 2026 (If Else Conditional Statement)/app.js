
// Chain 1: The very first condition is true, so "ELSE IF 1" and "2" are ignored.
if (true){
    console.log(" IF - BLOCK ");
}
else if(true){
    console.log(" ELSE IF - BLOCK 1 ");
}
else if(true){
    console.log(" ELSE IF - BLOCK 2 ");
}

// Chain 2: A separate if statement.
if (true){
    console.log(" IF - BLOCK ");
}
else {
    console.log(" ELSE BLOCK ");
}