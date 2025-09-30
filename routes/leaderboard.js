const express=require('express');
const leaderboard=express.Router();

leaderboard.get('/leaderboard',(req,res,next)=>{
  res.render('leaderboard',{pageTitle:'ecosaver',currentPage:'Leaderboard',isloggedin:req.isloggedin,user:req.session.user})
})

module.exports=leaderboard