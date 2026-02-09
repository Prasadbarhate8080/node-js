// const http=require('node:http');
// const fs = require("fs");
// //import http from "http"  when type is module

// const hostname='127.0.0.1';
// const port=3000;
// const server =http.createServer((req,res)=>{

//     res.statusCode=200;
//     res.setHeader('Content-Type','text/html');
//     res.end('<h1>hello world</h1>')
// });

// server.listen(port,hostname,()=>{
//     console.log(`Server running at http://${hostname}:${port}/`);
// });

// import {a,b} from './module.js'
// console.log(a)


// import obj from "./module.js"
// console.log(obj)

const a=require("./module2.js")
console.log(a)