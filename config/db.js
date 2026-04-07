
const mysql = require("mysql2")
require('dotenv').config() // //read env files and inject it into process

const {
  MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE
} = process.env

if (!MYSQL_USER || !MYSQL_HOST) {
  console.error('invalid env')
  process.exit(1)
}

const db = mysql.createConnection({
  host: MYSQL_HOST,
  user: MYSQL_USER,
  password: MYSQL_PASSWORD,
  multipleStatements: true,
})

db.query(`CREATE DATABASE IF NOT EXISTS ${MYSQL_DATABASE}`, (err) => {
  if (err) throw err;
  console.log("Database created")

  db.changeUser({ database: MYSQL_DATABASE })

  db.query(`
        CREATE TABLE IF NOT EXISTS vendors (
            id INT AUTO_INCREMENT PRIMARY KEY,
            first_name VARCHAR(100),
            last_name VARCHAR(100),
            email VARCHAR(100) UNIQUE,
            phone VARCHAR(20),
            password VARCHAR(255),
            is_verified BOOLEAN DEFAULT FALSE,
            otp VARCHAR(10),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP        )
        `)

  db.query(`
        CREATE TABLE IF NOT EXISTS products (
          id INT AUTO_INCREMENT PRIMARY KEY,
          product_name VARCHAR (100),
          price VARCHAR(100),
          size VARCHAR(50),
          description VARCHAR(100),
          image_1 VARCHAR(100),
          image_2 VARCHAR(100),
          image_3 VARCHAR(100),
          image_4 VARCHAR(100),
          image_5 VARCHAR(100),
          vendor_id INT(6),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP )
        `)

  db.query(`
        CREATE TABLE IF NOT EXISTS customer_order (
          id INT AUTO_INCREMENT PRIMARY KEY,
          customer_name VARCHAR(100),
          customer_email VARCHAR(100),
          customer_address VARCHAR(255),
          product_id INT(6),
          product_name VARCHAR(255),
          number_of_items INT(6),
          price_of_item FLOAT(4),
          total_price FLOAT(4),
          vat INT (20),
          price_after_vat DECIMAL(10, 2),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP )
    `)

  db.query(`
      CREATE TABLE IF NOT EXISTS customers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(255),
        customer_email VARCHAR(100),
        customer_address VARCHAR(255),
        phone VARCHAR(20),
        password VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP )
    `)
})



module.exports = db

