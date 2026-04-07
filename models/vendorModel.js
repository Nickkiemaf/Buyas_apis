// protection against sql injection

const db = require("../config/db")

exports.createVendor = (vendor, callback) => {
  const sql = `
        INSERT INTO vendors(first_name, last_name, email, phone, password, otp)
        VALUES(?, ?, ?, ?, ?, ?)
        `;

  db.query(


    sql,
    [vendor.first_name, vendor.last_name, vendor.email, vendor.phone, vendor.hashedPassword, vendor.otp],
    callback
  )

}

exports.findByEmail = (email, callback) => {
  db.query("SELECT * FROM vendors WHERE email = ?", [email], callback)
}




exports.vendor
