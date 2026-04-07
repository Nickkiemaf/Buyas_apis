const db = require("../config/db")

exports.createCustomer = (customer, callback) => {
  const sql = `
    INSERT INTO customers(customer_name, customer_email, customer_address, phone, password)
    VALUES(?, ?, ?, ?, ?)`;

  db.query(

    sql,
    [customer.customer_name, customer.customer_email, customer.customer_address, customer.phone, customer.hashedPassword],
    callback
  )
}

exports.findByEmail = (customer_email, callback) => {
  db.query("SELECT * FROM customers WHERE customer_email = ?", [customer_email], callback)
}


exports.customer