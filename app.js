const path=require('path');
const express=require('express');
const session=require('express-session');

const eventrouter=require('./routes/eventrouter');
const resourcerouter=require('./routes/resourcerouter');
const multer=require('multer');
const authrouter=require('./routes/authrouter');
const courserouter=require('./routes/courserouter');
const pageNot=require('./routes/pageNot')
const homePage=require('./routes/home')

const lessonPage=require('./routes/lesson')
const ChallengePage=require('./routes/challenges')
const leaderboard=require('./routes/leaderboard')
const videoDetail=require('./routes/videodetail')
const postPage=require('./routes/post')
const quizPage=require('./routes/quiz')
const profilePage=require('./routes/profile')
const accountPage=require('./routes/account')
const EcoPage=require('./routes/ecopost')
const lessonCreatePage=require('./routes/learnCreate')
const rootdir=require("./utils/pathutils");
const { root } = require('postcss');


const app=express();

app.set('view engine','ejs');
app.set('views','views');

const randomstring=(length)=>{
  const characters='abcdefghijklmnopqrstuvwxyz';
  let result='';
  for (let i=0;i<length;i++){
    result+=characters.charAt(Math.floor(Math.random()*characters.length));

  }
  return result;
}

const storage=multer.diskStorage({
  destination:(req,file,cb)=>{
    if (file.fieldname === 'videoname') {
      cb(null, 'uploads/');
    } else if (file.fieldname === 'challengeImage') {
      cb(null, 'image/');
    } 
    else if(file.fieldname==='profilephoto'){
cb(null, 'img/');
    }
    else if(file.fieldname==='photo'){
      cb(null,"upload/")
    }
    else {
      cb(new Error('Invalid field name'), false);
    }
  },
  filename:(req,file,cb)=>{
    cb(null,randomstring(10)+'-'+file.originalname);
  }
})

const filefilter=(req,file,cb)=>{
  if((file.fieldname==='photo') && (file.mimetype==='image/png' || file.mimetype==='image/jpg' || file.mimetype==='image.jpeg')){
    cb(null,true);
  }
  else if (file.fieldname === 'videoname' && file.mimetype === 'video/mp4') {
    cb(null, true);
  } else if (file.fieldname === 'challengeImage' && file.mimetype === 'image/png') {
    cb(null, true);
  }
  else if (file.fieldname === 'profilephoto' && file.mimetype === 'image/png') {
    cb(null, true);
  }
  else{
    cb(null,false);
  }
};


const upload = multer({ storage, filefilter });

app.session=require('express-session');

app.use(express.urlencoded()); 


const FileStore = require('session-file-store')(session);

app.use(session({
  store: new FileStore({ path: './sessions' }),
  secret:'ecolearn',
  resave:false,
  saveUninitialized:true,
  
}))

app.use(
  upload.fields([
    { name: 'videoname', maxCount: 1 },
    { name: 'challengeImage', maxCount: 1 },
     { name: 'profilephoto', maxCount: 1 },
     {name:'photo',maxCount:1}
  ])
);

app.use(express.static(path.join(rootdir,'public'))); 

app.use("/upload",express.static(path.join(rootdir,"upload")));


app.use("/resource/upload",express.static(path.join(rootdir,"upload")));

app.use("/event/upload",express.static(path.join(rootdir,"upload")));

app.use("/course/upload",express.static(path.join(rootdir,"upload")));

app.use((req,res,next)=>{
  req.isloggedin=req.session.isloggedin;
  next();
})

app.use(authrouter);

app.use((req,res,next)=>{
  if(req.isloggedin){
    next();
  }
  else{
    res.redirect("/login");
  }
})


app.use(homePage);




app.use(eventrouter);
app.use(courserouter);
app.use(resourcerouter);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/image', express.static(path.join(__dirname, 'image')));
app.use('/img', express.static(path.join(__dirname, 'img')));

app.use(postPage)
app.use(EcoPage)
app.use(lessonPage)
app.use(quizPage)
app.use(videoDetail)
app.use(lessonCreatePage)
app.use(ChallengePage)
app.use(leaderboard)
app.use(profilePage)
app.use(accountPage)

app.use(pageNot);





const PORT=3000;
app.listen(PORT,()=>{
  console.log(`Server is running on http://localhost:${PORT}`);
});