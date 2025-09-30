const path=require('path');
const express=require('express');
const resourcerouter=express.Router();

const rootdir=require("../utils/pathutils");
const resourcecontroller=require('../controllers/resourcecontroller');

resourcerouter.get("/resource",resourcecontroller.getresource);
resourcerouter.get("/resource/:prodid",resourcecontroller.getresourcedetail);
resourcerouter.get("/resourcepost",resourcecontroller.resourcepost);
resourcerouter.post("/postresource",resourcecontroller.postresource);
resourcerouter.post("/deleteprod/:prodid",resourcecontroller.postdeleteprod);


module.exports=resourcerouter;