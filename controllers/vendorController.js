
const bcrypt = require("bcryptjs")
const vendorModel = require("../models/vendorModel")
const productModel = require('../models/productModel')
const orderModel = require('../models/orderModel')
const nodemailer = require("nodemailer")
require("dotenv").config()
const fs = require('fs')
const jwt = require("jsonwebtoken")

exports.signup = async (req, res) => {
  const { first_name, last_name, email, phone, password } = req.body
  if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({ message: "All fields required." })
  }
  fs.writeFileSync('log.txt', 'Signup attempt ' + first_name + ' ' + last_name)

  //check if vendor exists
  vendorModel.findByEmail(email, async (err, results) => {
    if (err) return res.status(500).json({ message: err })
    if (results.length > 0) {
      return res.status(400).json({ message: "Vendor already exists" })
    }

    //password protection
    const hashedPassword = await bcrypt.hash(password, 10)
    const otp = Math.floor(100000 + Math.random() * 900000)
    const vendor = { first_name, last_name, email, phone, hashedPassword, otp }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MY_EMAIL,
        pass: process.env.PASS
      }

    })

    vendorModel.createVendor(vendor, async (err) => {
      if (err) return res.status(500).json({ message: err })

      const info = await transporter.sendMail({
        from: '"Buyas Marketplace" <mikailajibola1424@gmail.com>',
        to: email,
        subject: "Welcome, Verify Your Vendor Profile",
        text: otp
      })

      return res.json({ message: "Vendor created", otp })
    })
  })

}

// exports.verify = async (req, res) => {
//   const { otp, email } = req.body

//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.MY_EMAIL,
//       pass: process.env.PASS
//     }

//   })


//   const info = await transporter.sendMail({
//     from: '"Buyas Marketplace" <mikailajibola1424@gmail.com>',
//     to: email,
//     subject: "Welcome, Verify Your Vendor Profile",
//     text: otp
//   })

//   res.json({ message: "Email sent successfully." })

// }

// this is called object desctructuring. It allows you unpack values from an array 
// and assign them to distinct variables in a single concise expression.

exports.login = (req, res) => {
  const { email, password } = req.body
  if (!email || !password) { return res.status({ message: "All fields required. " }) }

  vendorModel.findByEmail(email, async (err, result) => {
    if (err) return res.status(500).json({ message: err })
    if (result.length < 1) {
      return "Vendor does not exists"
    }

    // password check
    const vendor = result[0]
    const passwordMatch = await bcrypt.compare(password, vendor.password)
    if (!passwordMatch) {
      return res.status(401).json({ message: "Incorrect Password" })
    }

    const vendor_id = vendor.id
    productModel.uploadedProducts(vendor_id, (err, products) => {
      if (err) return res.status(500).json({ message: err })

      if (products.length > 0) {
        vendor.products = products
      }
      else {
        vendor.products = 'No product found'
      }

      let productIdList = []
      for (let i = 0; i < products.length; i++) {
        productIdList.push(products[i].id)
      }
      productIdList = productIdList.join(',')

      //res.json(productIdList)
      const token = jwt.sign(
        { id: vendor.id, email: vendor.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      )

      orderModel.searchByIds(productIdList, (err, orders) => {
        if (err) return res.status(500).json({ message: "Order list fetch error" })


        return res.json({
          message: "Login Successful",
          data: {
            id: vendor.id,
            first_name: vendor.first_name,
            last_name: vendor.last_name,
            email: vendor.email,
            products: vendor.products,
            orders: orders
          },
          //token
        })
      })

    })

  })


}


exports.resetPassword = (req, res) => {
  res.json({
    message: "Vendor Password Reset"
  })
}

exports.verifyReset = (req, res) => {
  res.json({
    message: "Vendor Verify Reset"
  })
}

