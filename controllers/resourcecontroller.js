const Product = require("../models/resource");

exports.getresource=(req,res,next)=>{
  Product.fetchAll((products)=>{
    res.render('resource',{pagetitle:"Ecoproduct",currentPage:"Ecoproduct",products:products,isloggedin:req.isloggedin,user:req.session.user});
  });
}

exports.getresourcedetail=(req,res,next)=>{
  res.render('resourcedetail',{pagetitle:"Resources Detail",currentPage:"Resources Detail",isloggedin:req.isloggedin,user:req.session.user})
}

exports.resourcepost=(req,res,next)=>{
  res.render('postresource',{pagetitle:"Post your Products",currentPage:"Post your Products",isloggedin:req.isloggedin,user:req.session.user})
}

exports.postresource=(req,res,next)=>{
  const { resourcename, desc, detail, points, price } = req.body;
  if(!req.file){
    console.log("no file provided");
    res.redirect('/resourcepost');
  }
  const photo=req.file.path;
  const product = new Product(resourcename, desc, detail, points, price , photo);
  product.save();
  

  res.redirect('/resource');

}

exports.getresourcedetail=(req,res,next)=>{
  const productid=req.params.prodid;
  Product.findById(productid,product=>{
    if(!product){
      console.log("product not found");
      res.redirect('/resource');
    }
    else{
      res.render('resourcedetail',{
      pagetitle:"Product Details",currentPage:"Product Details",
      product:[product],isloggedin:req.isloggedin,user:req.session.user});

    }
    

  })
}

exports.postdeleteprod=(req,res,next)=>{
  const productid=req.params.prodid;
  Product.deleteById(productid,err=>{
    if(err){
      console.log(err);
    }
  res.redirect('/resource');
  })

}