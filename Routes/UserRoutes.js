const express = require('express');
const { updateUser, getOne, getAllUsers, deleteUser } = require('../controllers/userController');
const Router = express.Router();

Router.post('/update', updateUser)
Router.get('/getOne', getOne)
Router.get('/getAll', getAllUsers),
Router.delete('/delete', deleteUser)

module.exports = Router