// 1. Initial experiments with 'x'
let x = 10;
x = x + 10;   // 20
x = x - 10;   // 10
x += 100;     // 110
x -= 100;     // 10
x *= 100;     // 1000
x /= 2;       // 500
x **= 2;      // 250000 (500 to the power of 2)
console.log("Final value of x:", x);

// 2. Addition & Subtraction using the final value of x
let add = x + 10;
console.log("Addition (x + 10):", add);

let sub = x - 10;
console.log("Subtraction (x - 10):", sub);

// 3. Multiplication & Division (Fixed: assigning 'x' first before using shortcuts)
let mul = x; 
mul *= 100;
console.log("Multiplication (x * 100):", mul);

let div = x;
div /= 2;
console.log("Division (x / 2):", div);

// 4. Modulus (Fixed: created the variable using the % operator)
let mod = x % 3; // Finds the remainder when x is divided by 3
console.log("Modulus/Remainder (x % 3):", mod);

// 5. Exponentiation / Squaring (Fixed: assigning 'x' first)
let sq = x;
sq **= 2;
console.log("Square (x squared):", sq);