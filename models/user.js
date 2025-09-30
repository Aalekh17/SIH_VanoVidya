const path=require('path')
const fs=require('fs');

module.exports=class User{
constructor(profilephoto,Econame,Bio){
this.profilephoto=profilephoto
this.Econame=Econame
this.Bio=Bio
this.id=Math.random().toString()
}
save(){
const filePath=path.join(__dirname,'user.json')
User.fetchAll((image)=>{
  image.push(this)
fs.writeFile(filePath,JSON.stringify(image),()=>{
  console.log( ' create file written')
})
})}
static fetchAll(callback){
  const filePath=path.join(__dirname,'user.json')
  fs.readFile(filePath,(err,data)=>{
    if(!err){
      callback(JSON.parse(data))
    }
    else{
      callback([])
    }
  })
}
}