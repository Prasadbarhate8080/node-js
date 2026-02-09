const express=require('express');
const router=express.Router();

router.get('/',(req,res)=>{
    res.send('birds home page');
})

router.get('/about',(req,res)=>{
    res.send('About blog');
})

// router.get('/blogspot/:slug',(req,res)=>{
//     res.send(`fetch the blog spot for${req.params.slug}`);
// })

module.exports=router;