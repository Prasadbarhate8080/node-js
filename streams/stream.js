// const {Readable} = require('stream')
// const fs = require('fs')

// //let convert the text file into uppercase using streams

// const readableStream = fs.createReadStream("data.txt")
// const writableStream = fs.createWriteStream("output.txt")

// readableStream.on("data",(chunk) => {
//     console.log("data is",chunk.toString())
//     let finalString = chunk.toString().toUpperCase()
//     writableStream.write(finalString)
// })  

console.log(process.argv[0])
