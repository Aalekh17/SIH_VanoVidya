const path=require('path');
const express=require('express');
const eventrouter=express.Router();

const rootdir=require("../utils/pathutils");
const eventcontroller=require('../controllers/eventcontroller');

eventrouter.get("/events",eventcontroller.getevents);
eventrouter.get("/eventpost",eventcontroller.geteventspost);
eventrouter.post("/postevent",eventcontroller.postevent);
eventrouter.get("/event/:eventid",eventcontroller.geteventdetail);
eventrouter.post("/delevent/:eventid",eventcontroller.postdeletevent);
module.exports=eventrouter;