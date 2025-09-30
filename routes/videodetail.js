const express=require('express');
const videoDetail=express.Router();
const Create = require('../models/createdata');

videoDetail.get('/detail/:videoId',(req,res,next)=>{
  const videoId=req.params.videoId;
 Create.findById(videoId,(video)=>{ res.render('videoDetail',{pageTitle:'ecosaver',body:video,isloggedin:req.isloggedin,user:req.session.user})})
})

module.exports=videoDetail