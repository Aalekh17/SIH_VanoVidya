const express=require('express');
const ChallengePage=express.Router();

ChallengePage.get('/challenges',(req,res,next)=>{
  res.render('challenge',{pageTitle:'ecosaver',currentPage:'Challenges',isloggedin:req.isloggedin,user:req.session.user})
})

module.exports=ChallengePage