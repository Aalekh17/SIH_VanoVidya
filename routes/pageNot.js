const express=require('express');
const notPage=express.Router();

notPage.use((req,res,next)=>{
res.render('pageNot',{pageTitle:'Page Not Found'})
})

module.exports=notPage;