const fs=require("fs");
// console.log(fs)

console.log("satrting")
fs.appendFile("prasad.txt","prasad is good boy2",()=>{
    console.log("done");
    
})
// fs.writeFileSync("prasad.txt","prasad is good boy");
// fs.writeFile("prasad2.txt","prasad is good boy2",()=>{
//     console.log("done")
//     fs.readFile("prasad2.txt",(error,data)=>{
//         console.log(error,data.toString())
//     })
// })

// fs.appendFile("prasad.txt"," prasad is web dev",(e,d)=>{
//     console.log(d);
// })
// console.log(path.extname(myPath));
fs.readFile('prasad.txt',(error,data)=>{
   console.log(data.toString());
})
console.log("ending")
