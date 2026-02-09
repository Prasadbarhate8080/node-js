const express = require('express')
const app = express()
const port = 3000


//middleware 1
app.use((req,res,next)=>{
    console.log("m1");
    next()
})


///middleware 2
app.use((req,res,next)=>{
    console.log("m2");
    next()
})

app.get('/', (req, res) => {
  res.send('Hello World!2')
})

app.get('/:slug', (req, res) => {
    res.send(`hello ${req.params.slug}`)
  })

  
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
  })