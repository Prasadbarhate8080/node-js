import fs from "fs/promises"

let a=await  fs.readFile("prasad.txt")
 console.log(a.toString());
