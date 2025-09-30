const express=require('express');
const postPage=express.Router();

postPage.post('/post',(req,res,next)=>{
  res.render('post',{pageTitle:'ecosaver',ecochallenge:req.body.Challenges,point:req.body.points,isloggedin:req.isloggedin,user:req.session.user})
})

module.exports=postPage