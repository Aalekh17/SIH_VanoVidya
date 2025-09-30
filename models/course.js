const fs=require("fs");
const path=require("path");
const rootdir=require("../utils/pathutils");
const coursedatapath=path.join(rootdir,"data","course.json");

module.exports=class Course{
  constructor(coursename,desc,detail,points,photo){
    this.coursename=coursename;
    this.desc=desc;
    this.points=points;
    this.photo=photo;
    this.detail=detail;
  }

  save(){
    this.id=Math.random().toString();
    Course.fetchAll((courses)=>{
      courses.push(this);
      
      fs.writeFile(coursedatapath,JSON.stringify(courses),(err)=>{
        console.log(err);
      });
    });
  }

  static fetchAll(callback){
    fs.readFile(coursedatapath,(err,data)=>{
      callback(!err?JSON.parse(data):[]);
  });

  
}

static findById(courseid,callback){
    this.fetchAll(courses=>{
      const coursefound=courses.find(course=>course.id===courseid);
      callback(coursefound);

    })
  }

  static deleteById(courseid,callback){
      this.fetchAll(courses=>{
        courses=courses.filter(course=>course.id!==courseid);
        fs.writeFile(coursedatapath,JSON.stringify(courses),callback);
        
  
      })
    }
}