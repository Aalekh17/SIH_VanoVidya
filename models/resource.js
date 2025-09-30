const fs=require("fs");
const path=require("path");
const rootdir=require("../utils/pathutils");
const productdatapath=path.join(rootdir,"data","product.json");
module.exports=class Product{
  constructor(resourcename,desc,detail,points,price,photo){
    this.resourcename=resourcename;
    this.desc=desc;
    this.points=points;
    this.price=price;
    this.photo=photo;
    this.detail=detail;
  }

  save(){
    this.id=Math.random().toString();
    Product.fetchAll((products)=>{
      products.push(this);
      
      fs.writeFile(productdatapath,JSON.stringify(products),(err)=>{
        console.log(err);
      });
    });
  }

  static fetchAll(callback){
    
    fs.readFile(productdatapath,(err,data)=>{
      callback(!err?JSON.parse(data):[]);
  });

  
}

static findById(productid,callback){
    this.fetchAll(products=>{
      const productfound=products.find(product=>product.id===productid);
      callback(productfound);

    })
  }

  static deleteById(productid,callback){
    this.fetchAll(products=>{
      products=products.filter(product=>product.id!==productid);
      fs.writeFile(productdatapath,JSON.stringify(products),callback);
      

    })
  }
}


