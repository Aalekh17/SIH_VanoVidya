const path = require('path');
const express = require('express');
const courserouter = express.Router();

const rootdir = require("../utils/pathutils");
const coursecontroller = require('../controllers/coursecontroller');

courserouter.get("/course", coursecontroller.getcourse);
courserouter.get("/coursepost", coursecontroller.getcoursepost);
courserouter.post("/postcourse",coursecontroller.postcourse);
courserouter.get("/course/:courseid",coursecontroller.getcoursedetail);
courserouter.post("/deletecourse/:courseid",coursecontroller.deletecourse);

module.exports = courserouter;