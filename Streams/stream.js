/*

What is Stream?

Stream ek aisa mechanism hai jo data ko chhote-chhote pieces (chunks) me continuously 
read ya write karta hai, taake poora data ek saath memory me load na ho aur large data 
efficiently process ho sake.

*/

const fs = require('fs');

//  Read Data from the input.txt file using Stream.
const readStream = fs.createReadStream('input.txt');

// Create a File named as output.txt using Stream.
const writeStream = fs.createWriteStream('output.txt');


// Pipe the readStream to writeStream to copy data from input.txt to output.txt.
readStream.pipe(writeStream);


console.log('File copied using stream!');


/*

Explaination:

    Is code me pehle readStream aur writeStream create hote hain, jo sirf channels ready 
karte hain; input.txt se data turant read nahi hota aur output.txt me abhi kuch bhi 
nahi likha. Jab readStream.pipe(writeStream) call hota hai, tab input.txt ka data chunk 
by chunk automatically output.txt me flow karna shuru hota hai, aur ye poora process 
memory efficient hai. Console me File copied using stream! turant print ho jata hai, 
lekin file ka data write hone ka process background me continue hota hai.

*/