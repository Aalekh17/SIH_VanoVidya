const path=require('path')
const fs=require('fs');
const rootdir=require("../utils/pathutils");
const userdatapath=path.join(rootdir,"data","userdata.json");

module.exports=class Userdata{
constructor(name,email,password,role){
this.name=name
this.email=email
this.password=password
this.role=role
}
save(){
    
    Userdata.fetchAll((courses)=>{
      courses.push(this);
      
      fs.writeFile(userdatapath,JSON.stringify(courses),(err)=>{
        console.log(err);
      });
    });
  }

  static fetchAll(callback){
    fs.readFile(userdatapath,(err,data)=>{
      callback(!err?JSON.parse(data):[]);
  });
}
static findByEmail(email, callback) {
  Userdata.fetchAll(users => {
    const user = users.find(u => u.email === email);
    callback(user);
  });
}
}