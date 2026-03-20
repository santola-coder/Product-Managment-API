const Product = require("../models/productModel");


// get all product 
const getAllProducts = async (req, res) => {

  const data = await Product.getAll();
  res.json(data);
//   console.log(data);
  return getAllProducts;
};


// get product by id 
const getProductById = async(req, res) => {

    const data = await Product.getById();
    res.json(data);

    return getProductById;
};

// get edit or modify products

const updateProduct = async (req,res)=>{

    const data = Product.update();
    res.json(data);
    return updateProduct;
};

// delete handler servies 
const deleteProduct = async(req,res) => {

    const data = Product.delete();
    res.json(data);
    return deleteProduct;
}
