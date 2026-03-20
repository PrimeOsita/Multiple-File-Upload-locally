// Import product Model
const upload = require('../middleWare/multer');
const ProductModel = require('../models/product')
const fs = require('fs')

exports.addProduct = async (req, res) => {
    try {
        const { productName, description, productPrice } = req.body;
        console.log('Req Files', req.files)
         const imagePaths = req.files.map((img) => img.path);

        const images = []
        const imagePublicIds = [];
        const productData = {
           productName,
           description,
           productPrice,
           images: imagePaths,
           imagePublicIds
        }
        const product = await ProductModel.create(productData)
        res.status(201).json({
            message: 'Product added successfully',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}
exports.updateProduct = async (req, res) => {

    try {
        const { id } = req.params;
          const product = await ProductModel.findByPk(id)
        if (!product) {
           return res.status(404).json({
          message: 'Product not found'
            })
        }
         const { productName, description, productPrice } = req.body;
         const productData = {
            productName,
            description,
            productPrice,
         }
        
        if (req.files) {
          product.images.forEach(element => {
            const oldPath = fs.existsSync(element);
            if(oldPath) {
                fs.unlinkSync(element)
            }
          });
          productData.images = req.files.map((img) => img.path)
        }
        const updatedProduct = await ProductModel.update(productData, {where: {id}})
        // Send a success response
        res.status(200).json({
            message: 'product updated successfully',
            data: updatedProduct
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }  
};
exports.getOne = async (req, res) => {
    try {
        const {id} = req.params;
        const product = await ProductModel.findByPk(id);
        if(!id) {
            return res.status(404).json({
                message: 'Product does not exist'
            })
        }
        res.status(200).json({
            message: 'Found successfully',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    } 
}
exports.getAll = async (req, res) => {
    try {
        const product = await ProductModel.findAll()
        res.status(200).json({
            message: 'All users found successfully',
           product
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    } 
}
exports.deleteOne = async (req, res) => {
    try {
        const { id } = req.params;

        const delProduct = await ProductModel.findByPk(id);
        if (!delProduct) {
          return res.status(404).json({
                message: 'Product not found'
            })
        } 
        if (req.files) {
            product.images.forEach(element =>{
                 const oldImagePath = fs.existsSync(element);
                 if(oldImagePath){
                    fs.unlinkSync(element)
                 }
            });
           productData.images = req.files.map((img) => img.path)
        }
    const deleted = ProductModel.destroy({
            where: {id}
        })
    res.status(200).json({
        message: 'deleted successfully'
    })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}