const Event = require("../models/event");


exports.getevents=(req,res,next)=>{
  Event.fetchAll((events)=>{
    res.render('events',{pagetitle:"Events",currentPage:"Events",events:events,isloggedin:req.isloggedin,user:req.session.user});
  });
}
exports.geteventspost=(req,res,next)=>{
  res.render('postevent',{pagetitle:"Launch your Events",currentPage:"Launch your Events",isloggedin:req.isloggedin,user:req.session.user});
}

exports.postevent = (req, res, next) => {
  const { eventname, desc, detail, points } = req.body;
  
  if(!req.file){
    console.log("no file provided");
    res.redirect('/eventpost');
  }
  const photo ='upload\\'+ req.files['photo'][0].filename
  const event = new Event(eventname, desc, detail, points, photo);
  event.save();

  res.redirect('/events');
};

exports.geteventdetail=(req,res,next)=>{
  const eventid=req.params.eventid;
  Event.findById(eventid,event=>{
    if(!event){
      console.log("event not found");
      res.redirect('/events');
    }
    else{
      res.render('eventdetail',{
      pagetitle:"Event Details",currentPage:"Event Details",
      event:[event],isloggedin:req.isloggedin,user:req.session.user});

    }
    

  })
  

};

exports.postdeletevent=(req,res,next)=>{
  const eventid=req.params.eventid;
  Event.deleteById(eventid,err=>{
    if(err){
      console.log(err);
    }
  res.redirect('/events');
  })

}