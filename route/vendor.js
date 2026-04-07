
const express = require("express")
const router = express.Router()

const vendorController = require("../controllers/vendorController")

router.post("/signup", vendorController.signup)
router.post("/verify", vendorController.verify)
router.post("/login", vendorController.login)
router.post("/password/reset", vendorController.resetPassword)
router.post("/password/verify", vendorController.verifyReset)


module.exports = router
