const path=require('path');
const express=require('express');
const authrouter=express.Router();

const rootdir=require("../utils/pathutils");
const authcontroller=require('../controllers/authcontroller');

authrouter.get("/login",authcontroller.getlogin);
authrouter.get("/signup",authcontroller.getsignup);
authrouter.post("/postuser",authcontroller.postuserdata);
authrouter.post("/postlogin",authcontroller.postlogindata);
authrouter.post("/logout",authcontroller.postlogout);

module.exports=authrouter;