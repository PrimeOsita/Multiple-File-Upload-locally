const express = require('express')
const Router = express.Router();
const upload = require('../middleWare/multer');
const { addProduct, updateProduct, getOne, deleteOne, getAll } = require('../controllers/productController');

Router.post('/add-product', upload.array('images', 3), addProduct)
Router.put('/update-product/:id', upload.array('images', 3), updateProduct)
Router.get('/get-product/:id',  getOne)
Router.delete('/delete-product/:id',  deleteOne)
Router.get('/getAll-product',  getAll)

module.exports = Router