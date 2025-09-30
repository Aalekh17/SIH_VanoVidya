const path=require('path')
const fs=require('fs');


module.exports=class Create{
constructor(video,videotitle,videodescription){
this.video=video;
this.videotitle=videotitle
this.videodescription=videodescription
this.id=Math.random().toString()
}
save(){
const filePath=path.join(__dirname,'create.json')
Create.fetchAll((video)=>{
  video.push(this)
fs.writeFile(filePath,JSON.stringify(video),()=>{
  console.log( ' create file written')
})
})}
static fetchAll(callback){
  const filePath=path.join(__dirname,'create.json')
  fs.readFile(filePath,(err,data)=>{
    if(!err){
      callback(JSON.parse(data))
    }
    else{
      callback([])
    }
  })
}
static findById(videoId,callback){
Create.fetchAll((video)=>{
   const getVideo=video.find((video)=>video.id===videoId)
   callback(getVideo)
})
}
static searchById(search, callback) {
  const searchWords = search.toLowerCase().split(" ");

  Create.fetchAll((videos) => {
    const results = videos.filter((video) => {
      const titleWords = video.videotitle.toLowerCase().split(" ");
      return searchWords.some((word) => titleWords.includes(word));
    });
    callback(results);
  });
}
}