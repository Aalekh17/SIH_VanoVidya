const Userdata = require("../models/userdata");

exports.getlogin=(req,res,next)=>{
  res.render('./auth/login',{pagetitle:"Login Page",currentPage:"Login Page",isloggedin:false,user:req.session.user});
}
exports.getsignup=(req,res,next)=>{
  res.render('./auth/signup',{pagetitle:"Signup Page",currentPage:"Signup Page",isloggedin:false,user:req.session.user});
}
exports.postuserdata = (req, res, next) => {
  const { name, email, password, role} = req.body;

  
  const course = new Userdata(name, email, password, role);
  course.save();

  res.redirect('/login');
};

// exports.postlogindata = async (req, res, next) => {
//   const {email,password}=req.body;
//   const user= await Userdata.findByEmail(email);
//   if(!user){
//     res.redirect('/login');
//   }
  
//   req.session.isloggedin=true;
//   res.redirect('/' )
// };

exports.postlogindata = (req, res, next) => {
  const { email, password } = req.body;
  Userdata.findByEmail(email, user => {
    if (!user) {
      return res.redirect('/login'); // return to prevent further execution
    }
    const ismatch=password===user.password;
    if(!ismatch){
      return res.redirect('/login');
    }
    req.session.isloggedin = true;
    req.session.user = user;
    req.session.save();
   
    return res.redirect('/');
  });
};

exports.postlogout = (req, res, next) => {
  req.session.destroy(()=>{
    res.redirect('/login')
  })
};
