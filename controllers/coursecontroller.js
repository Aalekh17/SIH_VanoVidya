const Course = require("../models/course");

exports.getcourse=(req,res,next)=>{
  Course.fetchAll((courses)=>{
    res.render('courses',{pagetitle:"Courses",currentPage:"Courses",courses:courses,isloggedin:req.isloggedin,user:req.session.user});
  });
};

exports.getcoursepost=(req,res,next)=>{
  res.render('postcourse',{pagetitle:"Post your Courses",currentPage:"Post your Courses",isloggedin:req.isloggedin,user:req.session.user})
}

exports.postcourse = (req, res, next) => {
  const { coursename, desc, detail, points} = req.body;
 
  console.log(req.file);

  if(!req.file){
    console.log("no file provided");
    res.redirect('/coursepost');
  }

  const photo ='upload\\'+ req.files['photo'][0].filename
  console.log(photo)
  const course = new Course(coursename, desc, detail, points, photo);
  course.save();
  res.redirect('/course');

};

exports.getcoursedetail=(req,res,next)=>{
  const courseid=req.params.courseid;
  
  Course.findById(courseid,course=>{
    if(!course){
      console.log("course not found");
      res.redirect('/courses');
    }
    else{
      res.render('coursedetail',{
      pagetitle:"Course Details",currentPage:"Course Details",
      course:[course],isloggedin:req.isloggedin,user:req.session.user});

    }
    

  })
  

};

exports.deletecourse=(req,res,next)=>{
  const courseid=req.params.courseid;
  Course.deleteById(courseid,err=>{
    if(err){
      console.log(err);
    }
  res.redirect('/course');
  })

}
