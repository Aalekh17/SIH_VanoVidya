const express=require('express');
const homePage=express.Router();

homePage.get('/',(req,res,next)=>{
  console.log(req.session);
  res.render('home',{pageTitle:'ecosaver',currentPage:'Dashboard',isloggedin:req.isloggedin,user:req.session.user})
})

module.exports=homePage