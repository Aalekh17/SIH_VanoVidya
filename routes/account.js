const express=require('express');
const accountPage=express.Router();

accountPage.get('/account',(req,res,next)=>{
  res.render('account',{pageTitle:'ecosaver',isloggedin:req.isloggedin,user:req.session.user})
})
accountPage.post('/account',(req,res,next)=>{
   const imgUrl='/img/'+  req.files['profilephoto'][0].filename;
  res.redirect('/profile')
})
module.exports=accountPage