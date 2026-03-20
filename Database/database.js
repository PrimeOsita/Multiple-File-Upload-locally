const { Sequelize } = require('sequelize')
const dotenv = require('dotenv')
dotenv.config()
const DB_NAME = process.env.DB_NAME
const DB_USER = process.env.DB_USER
const DB_PASSWORD = process.env.DB_PASSWORD
const HOST = process.env.HOST
const sequelize = new Sequelize (DB_NAME, DB_USER, DB_PASSWORD,{
    host: HOST,
    dialect: 'mysql'
} )
module.exports = sequelize
