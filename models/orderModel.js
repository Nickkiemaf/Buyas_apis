
const db = require("../config/db")

exports.customerOrder = (order, callback) => {
  const sql = `
        INSERT INTO customer_order(customer_name, customer_email, product_id, product_name,
        number_of_items, price_of_item, total_price, vat, price_after_vat, customer_address)
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

  db.query(

    sql,
    [order.customer_name, order.customer_email, order.product_id, order.product_name,
    order.number_of_items, order.price_of_item, order.total_price, order.vat, order.price_after_vat, order.customer_address,],

    callback
  )

}

exports.vendorOrders = (product_id, callback) => {
  db.query("SELECT * FROM customer_order WHERE product_id = ?", [product_id], callback)
}

exports.searchByIds = (productIdList, callback) => {
  db.query("SELECT * from customer_order WHERE id IN (?)", [productIdList], callback)
}

exports.customerOrders = (customer_email, callback) => {
  db.query("SELECT * FROM customer_order WHERE customer_email = ?", [customer_email], callback)
}



exports.order