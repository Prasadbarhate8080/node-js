const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('Hello World!2')
})

app.get('/:slug', (req, res) => {
    res.send(`hello ${req.params.slug}`)
  })
//   app.get('/blog', (req, res) => {
//     res.send('blog')
//   })

//   app.get('/', (req, res) => {
//     res.send('contact')
//   })

  

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})