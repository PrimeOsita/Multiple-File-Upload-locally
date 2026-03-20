const { Sequelize, DataTypes, Model} = require('sequelize')
const sequelize = require('../Database/database')

class user extends Model{}
  user.init({
     id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      firstNam: {
        type: DataTypes.STRING,
        allowNull: false
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      age: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
      }
  }, {
    sequelize,
    modelName: 'user',
  });
  module.exports = user
