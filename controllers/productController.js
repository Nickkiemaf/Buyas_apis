
const productModel = require("../models/productModel")

exports.productUpload = async (req, res) => {
  const { product_name, price, size, description, image_1,
    image_2, image_3, image_4, image_5, vendor_id } = req.body

  if (!product_name || !price || !size || !description || !vendor_id) {
    return res.status(400).json({ message: "All fields required" })
  }

  const product = {
    product_name, price, size, description, image_1, image_2, image_3, image_4, image_5, vendor_id
  }

  //checks if vendor exists
  productModel.verifyVendorExists(vendor_id, (err, result) => {
    if (err) return res.status(500).json({ err: err })
    if (result.length === 0) return res.status(400).json({ message: "Vendor does not exists." })

    //check if vendor is verified
    productModel.checkVendorVerificationStatus(vendor_id, (err, result) => {
      if (err) return res.status(500).json({ err: err })
      if (result.length === 0) return res.status(400).json({ message: "Vendor not verified" })
      res.json()
      //res.status(200).json({ message: "Vendor is verified" })

      //creates product
      productModel.createProduct(product, (err) => {
        if (err) return res.status(500).json({ message: err })
        return res.json({ message: "Product successfully uploaded." })
      })
    })


  })


}

exports.availableProduct = (req, res) => {
  const product_name = req.body.product_name
  productModel.availableProduct(product_name, (err, result) => {
    if (err) return res.status(500).json({ message: err })

    if (result.length > 1) {

      const product = result[0]

      return res.json({
        message: "Available products",
        data: {
          id: product.id,
          product_name: product.product_name,
          price: product.prize,
          size: product.size,
          description: product.description,
          image_1: product.image_1,
          image_2: product.image_2,
          image_3: product.image_3,
          image_4: product.image_4,
          image_5: product.image_5
        }
      })
    }

  })

}

exports.searchProduct = (req, res) => {
  const product_name = req.body.product_name
  productModel.searchProduct(product_name, (err, results) => {
    if (err) return res.status(500).json({ err: err })

    if (results.length === 0) {
      const searchedProduct = results[0]
      return res.status(400).json({ message: "Product not found" })
    }

    if (results.length > 0) {
      const searchedProduct = results
      return res.json({
        message: "Product found",
        data: {
          searchedProduct
        }
      })
    }
  })
}