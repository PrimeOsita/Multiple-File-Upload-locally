const userModel = require('../models/user');
exports.createUser = async (req, res) => {
  try {
      const {firstName, lastName, age, status, email, password} = req.body;

    const user  = {
        firstName,
        lastName,
        age,
        status,
        email,
        password
    }
    const userDetails = await userModel.create(user)
    res.status(200).json({
        message: 'User created successfully'
    })
  } catch (error) {
    res.status(500).json({
        error: error.message
    }) 
  }
};
exports.updateUser = async (req, res) => {
    try {
        const { firstName, lastName, age, status} = req.body;
        const userData = {
            firstName,
            lastName,
            age,
            status
        }

        const updatedUser = await userModel.findByPk(id);
        if (!updatedUser) {
            res.status(404).json({
                message: 'User not found'
            })
        }
       if(updatedUser) {
        res.status(200).json({
            message: 'User updated successfully'
        })
       }
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}
exports.getAllUsers = async (req, res) => {
     try {
        const users = await ProductModel.findAll()
        res.status(200).json({
            message: 'All users found successfully',
           users
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    } 
};
exports.getOne = async (req, res) => {
    try {
        const { id } = req.params;
        const singleUser = await userModel.findByPk(id)
        if(!id) {
            res.status(404).json({
                message: 'User not found'
            })
        } else {
            res.status(200).json({
                message: 'Found successfully',
                singleUser
            })
        }
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await userModel.destroy(id)
        if(!id) {
            res.status(404).json({
                message: 'User not found'
            })
        } else {
            res.status(200).json({
                message: 'User deleted successfully'
            })
        }
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }    
}