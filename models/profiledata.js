const path=require('path')
const fs=require('fs');

module.exports=class Profile{
constructor(image,challenge,points){
this.image=image
this.challenge=challenge
this.points=points
this.task=1
this.id=Math.random().toString()
}
save(){
const filePath=path.join(__dirname,'image.json')
Profile.fetchAll((image)=>{
  image.push(this)
fs.writeFile(filePath,JSON.stringify(image),()=>{
  console.log( ' create file written')
})
})}
static fetchAll(callback){
  const filePath=path.join(__dirname,'image.json')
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