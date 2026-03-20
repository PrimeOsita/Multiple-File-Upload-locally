const express = require('express');
const PORT = process.env.PORT || 8900;
require('dotenv').config()
const sequelize = require('./Database/database')
const ProductRoutes = require('./Routes/productRoutes')
const UserRoutes = require('./Routes/UserRoutes')
const mysql = require('mysql2')
const app = express()
app.use(express.json())
app.use(ProductRoutes)
app.use(UserRoutes)
const database = async () => {
    try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error.message);
}
}
database()


app.listen(PORT, ()=>{
    console.log(`server is running on Port: ${PORT}`)
})
