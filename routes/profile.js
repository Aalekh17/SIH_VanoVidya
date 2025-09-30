const express=require('express');
const Profile = require('../models/profiledata');
const profilePage=express.Router();

profilePage.get('/profile',(req,res,next)=>{
 Profile.fetchAll((image)=>{ res.render('profile',{pageTitle:'ecosaver',currentPage:'Profile',body:image,isloggedin:req.isloggedin,user:req.session.user})})
})
profilePage.post('/profile',(req,res,next)=>{
  console.log(req.body)
  const photoUrl='/image/'+  req.files['challengeImage'][0].filename;

  const photoFetch= new Profile(photoUrl , req.body.challenge,req.body.points)
  photoFetch.save()
  res.redirect('/challenges')
})

module.exports=profilePage