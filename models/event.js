const fs=require("fs");
const path=require("path");
const rootdir=require("../utils/pathutils");
const eventdatapath=path.join(rootdir,"data","event.json");
module.exports=class Event{
  constructor(eventname,desc,detail,points,photo){
    this.eventname=eventname;
    this.desc=desc;
    this.points=points;
    this.photo=photo;
    this.detail=detail;
  }

  save(){
    this.id=Math.random().toString();
    Event.fetchAll((events)=>{
      events.push(this);
      
      fs.writeFile(eventdatapath,JSON.stringify(events),(err)=>{
        console.log(err);
      });
    });
  }

  static fetchAll(callback){
    
    fs.readFile(eventdatapath,(err,data)=>{
      callback(!err?JSON.parse(data):[]);
  });

  
}

static findById(eventid,callback){
    this.fetchAll(events=>{
      const eventfound=events.find(event=>event.id===eventid);
      callback(eventfound);

    })
  }

  static deleteById(eventid,callback){
      this.fetchAll(events=>{
        events=events.filter(event=>event.id!==eventid);
        fs.writeFile(eventdatapath,JSON.stringify(events),callback);
        
  
      })
    }
}


