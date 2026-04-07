
const orderModel = require("../models/orderModel")

exports.customerOrder = (req, res) => {
  const { customer_name, customer_email, customer_address, product_id, product_name, number_of_items,
    price_of_item } = req.body

  if (!customer_name || !customer_email || !product_id || !product_name || !price_of_item
    || !number_of_items || !customer_address) {
    return res.status(400).json({ message: "Complete to order" })
  }

  //check if product exists by id
  if (!product_id) return res.status(400).json({ message: "Product not found." })

  const total_price = number_of_items * price_of_item
  const vat = 7.5 / 100 * total_price

  const price_after_vat = total_price + vat


  const order = {
    customer_name, customer_email, customer_address, product_id, product_name, number_of_items,
    price_of_item, total_price, vat, price_after_vat
  }

  orderModel.customerOrder(order, (err) => {
    if (err) return res.status(500).json({ message: err })

    return res.json({
      message: "Order Successful",
      data: {
        customer_name: order.customer_email,
        customer_email: order.customer_email,
        customer_address: order.customer_address,
        product_id: order.product_id,
        product_name: order.product_name,
        number_of_items: order.number_of_items,
        price_of_item: order.price_of_item,
        total_price: order, total_price,
        vat: order.vat,
        price_after_vat: order.price_after_vat
      }
    })

  })

}