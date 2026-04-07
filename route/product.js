
const express = require("express")
const router = express.Router()

const productController = require("../controllers/productController")

router.post("/upload", productController.productUpload)
router.post("/availableProduct", productController.availableProduct)
router.post("/availableProduct", productController.availableProduct)
router.post("/searchProduct", productController.searchProduct)

module.exports = router
