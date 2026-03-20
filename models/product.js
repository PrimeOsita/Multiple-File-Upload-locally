const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../Database/database')

class Product extends Model {}
  Product.init({
    id: {
            allowNull: false,
            primaryKey: true,
            type: DataTypes.INTEGER,
            defaultValue: DataTypes.UUIDV4
          },
          productName: {
            type: DataTypes.STRING,
            allowNull: false
          },
          description: {
            type: DataTypes.STRING,
            allowNull: false
          },
          productPrice: {
            type: DataTypes.INTEGER,
            allowNull: false
          },
          images: [{
            type: DataTypes.STRING,
            allowNull: false,
            get() {
              const value = this.getDataValue('images')
              // Parse the stored JSON string back to an array
              return value ? JSON.parse(value) : []
            },
            set(val) {
              // stringify the array into a JSON string before saving 
              this.setDataValue('images', JSON.stringify(val));
            }
          }],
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
    modelName: 'Product',
  });
  
module.exports = Product
