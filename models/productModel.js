
const db = require("../config/db")

exports.createProduct = (product, callback) => {
  const sql = `
        INSERT INTO products(product_name, price, size, description, image_1, image_2, image_3, image_4, image_5, vendor_id)
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

  db.query(

    sql,
    [product.product_name, product.price, product.size,
    product.description, product.image_1, product.image_2, product.image_3, product.image_4,
    product.image_5, product.vendor_id],

    callback
  )

}

exports.availableProduct = (product_name, callback) => {
  db.query("SELECT * FROM products WHERE product_name = ?", [product_name], callback)
}

exports.verifyVendorExists = (vendor_id, callback) => {
  db.query("SELECT * FROM vendors WHERE id = ?", [vendor_id], callback)
}

exports.checkVendorVerificationStatus = (vendor_id, callback) => {
  db.query("SELECT * FROM vendors WHERE id = ? AND is_verified = TRUE",
    [vendor_id], callback)
}

exports.searchProduct = (product_name, callback) => {
  db.query("SELECT * FROM products WHERE product_name LIKE ? OR image_1 LIKE ? OR image_2 LIKE ? OR image_3 LIKE ? OR image_4 LIKE ? OR image_5 LIKE ?",
    [`%${product_name}%`, `%${product_name}%`, `%${product_name}%`, `%${product_name}%`, `%${product_name}%`, `%${product_name}%`], callback)
}

exports.uploadedProducts = (vendor_id, callback) => {
  db.query("SELECT * FROM products WHERE vendor_id = ?", [vendor_id], callback)
}

exports.product