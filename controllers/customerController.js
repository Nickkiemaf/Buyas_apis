
const bcrypt = require("bcryptjs")
const customerModel = require("../models/customerModel")
const orderModel = require("../models/orderModel")

exports.signup = async (req, res) => {
  const { customer_name, customer_email, customer_address, phone, password } = req.body
  if (!customer_name || !customer_email || !customer_address || !phone || !password) {
    return res.status(400).json({ message: "All fields required" })
  }

  //check if customer already exists
  customerModel.findByEmail(customer_email, async (err, result) => {
    if (err) return res.status(500).json({ err: err })
    if (result.length > 0) {
      return res.status(400).json({ message: "Customer already exists" })
    }

    //password protection
    const hashedPassword = await bcrypt.hash(password, 10)
    const customer = { customer_name, customer_email, customer_address, phone, hashedPassword }

    customerModel.createCustomer(customer, (err) => {
      if (err) return res.status(500).json({ err: err })
      return res.json({ message: "Customer profile created" })
    })
  }

  )

}

exports.login = (req, res) => {
  const { customer_email, password } = req.body
  if (!customer_email || !password) { return res.status(400).json({ message: "All fields required" }) }

  customerModel.findByEmail(customer_email, async (err, result) => {
    if (err) return res.status(500).json({ err: err })
    if (result.length < 1) { return "Create a customer profile to shop" }

    //password check
    const customer = result[0]
    const passwordMatch = await bcrypt.compare(password, customer.password)
    if (!passwordMatch) { return res.status(401).json({ message: "Incorrect passowrd" }) }

    orderModel.customerOrders(customer_email, (err, orders) => {
      if (err) return res.status(500).json({ err: err })

      return res.json({
        message: "Login successful",
        orders: orders

      })
    })


  })
}