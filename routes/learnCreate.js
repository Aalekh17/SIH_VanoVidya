const express=require('express');
const Create = require('../models/createdata');
const lessonCreatePage=express.Router();

lessonCreatePage.get('/lesson/create',(req,res,next)=>{
  res.render('lessonCreate',{pageTitle:'ecosaver',isloggedin:req.isloggedin,user:req.session.user})
})
lessonCreatePage.post('/created/video',(req,res,next)=>{
  const fileVideo= '/uploads/' + req.files['videoname'][0].filename;
   const createModel= new Create(fileVideo,req.body.videotitle,req.body.videodescription)
   createModel.save()
 res.redirect('/lesson')
})

module.exports=lessonCreatePage