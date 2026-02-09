const express=require('express');
const blog=require('./blog')

const app=express();
const port=3000
1
app.use(express.static("public"))
app.use('/blog',blog);


app.get('/',(req,res)=>{
    console.log("hey its get request");
    res.send("hello world21");
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
  })
