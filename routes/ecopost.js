const express=require('express');
const Profile = require('../models/profiledata');
const EcoPage=express.Router();


EcoPage.get('/ecopost',(req,res,next)=>{
Profile.fetchAll((image)=>{res.render('ecopost',{pageTitle:'ecosaver' ,body:image,isloggedin:req.isloggedin,user:req.session.user})})
})

module.exports=EcoPage