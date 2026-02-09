// import express from "express"
// import status from "express-status-monitor"
// import fs from "fs"
const express = require("express")
const status = require("express-status-monitor")
const fs = require("fs")
const app = express();
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(status())
app.get("/",async(req,res) => {
    // let filedata =  fs.readFileSync("data.txt","utf-8")
    // res.send(filedata)                                  
    // let data = fs.createReadStream("data.txt");
    // data.pipe(res)

    // const video = fs.readFileSync("file_example_MP4_480_1_5MG.mp4")
    // res.writeHead(200,{"content-type":"video/mp4"})
    // return res.end(video)    
    // try {    
    //     const video = fs.createReadStream("file_example_MP4_480_1_5MG.mp4")
    //     res.writeHead(200,{"content-type":"video/mp4"})
    //     video.pipe(res)
    // } catch (error) {
    //     console.log(error)
    // }

    const readStream = fs.createReadStream("data.txt")
    const writeStream = fs.createWriteStream("output.txt");

    readStream.on("data",(chunk) => {
        console.log(chunk.toString())
        writeStream.write(chunk)
    })

    return res.end("prasad")
})  
app.listen(8000)

// const http = require("http")
// const server = http.createServer((req,res) => {
//     console.log(req)
//     res.end("prasad")
// })


// const PORT = 8000;
// server.listen(PORT,() => {
//     console.log(`sever is running on the port ${PORT}`)
// })