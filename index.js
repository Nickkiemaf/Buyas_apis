
// pull the express and dotenv packages
const express = require("express")
require("dotenv").config() //read env files and inject it into process
const cors = require("cors")

//creating our routes
const vendorRoutes = require("./route/vendor")
const productRoutes = require("./route/product")
const orderRoutes = require("./route/order")
const customerRoutes = require("./route/customer")

// creating an express server "app"
const app = express()

// middleware starts here and comes after requiring packages
//supports the json format
app.use(express.json())
app.use(cors())

// handle preflight
// app.options('*', (req, res) => { res.sendStatus(200) })
app.use((req, res, next) => {
    if (req.method === "options") {
        return res.status(200)
    }
    next()
})

// every request to /vendor sent to vendor routes
app.use("/vendor", vendorRoutes)
app.use("/product", productRoutes)
app.use("/order", orderRoutes)
app.use("/customer", customerRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log("Server is running on Port " + PORT)
})


