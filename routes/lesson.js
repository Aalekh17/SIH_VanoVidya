const express=require('express');
const lessonPage=express.Router();
const Create = require('../models/createdata');

lessonPage.get('/lesson',(req,res,next)=>{
Create.fetchAll((info)=>{ res.render('lesson',{pageTitle:'ecosaver',body:info,currentPage:'Lessons',isloggedin:req.isloggedin,user:req.session.user})
})})
lessonPage.post('/lesson',(req,res,next)=>{
  const searchEngine=req.body.usersearch.toLowerCase();
Create.searchById(searchEngine,(info)=>{ res.render('lesson',{pageTitle:'ecosaver',body:info,isloggedin:req.isloggedin,user:req.session.user})
})})

module.exports=lessonPage