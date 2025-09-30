const express=require('express');
const quizPage=express.Router();

quizPage.get('/quiz',(req,res,next)=>{
  res.render('quiz',{pageTitle:'ecosaver',isloggedin:req.isloggedin,user:req.session.user})
})

module.exports=quizPage