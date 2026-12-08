const express = require('express')
const dotenv = require('dotenv')

// load env variables
dotenv.config()

// create a server
const app = express()

// middleware
app.use(express.json())

// define the port
const PORT = process.env.PORT 

if (!PORT) {
    console.error('Port not defined')
    process.exit(1)
    
}

const PRODUCTS = [
    { id: 1, name: "system", price: 2000 },
    { id: 2, name: "phone", price: 1000 },
    { id: 3, name: "screen", price: 3000 }
]


// get all products
app.get('/products', (req, res) => {
    console.log(`Got a request from: ${req.path}`);

    res.send(PRODUCTS)
})

// get product by id
app.get('/products/:id', (req, res) => {
    console.log(`Got a request from: ${req.path}`);

    // extract id fro request parameters
    const { id } = req.params

    // find a product that matches teh request 
    const foundProduct = PRODUCTS.find((product) => product.id == id)

    // response
    res.send(foundProduct)
})

// register the endpoints
app.get('/', (req, res) => {
    console.log(`Got a request from: ${req.baseUrl}`);

    // send a response
    res.send("Hello World!")
})

// check for server health
app.get('/health', (req, res) => {
    console.log(`Got a request from: ${req.path}`);

    // send a response
    res.send("I am OK")
})

app.post('/products', (req, res) => {
    // get product from request

    const product = req.body

    console.log(product);

    // define
    const id = PRODUCTS.length + 1
    product.id = id

    // add the product
    PRODUCTS.push(product)

    // send a response
    res.send(product)
})

// update a product
app.patch('/products/:id', (req, res) => {
    // get the id from request parameters
    const { id } = req.params

    // get the product from req.body
    const { name, price } = req.body

    // find a product that matches the requested id
    const foundProduct = PRODUCTS.find((product) => product.id == id)

    // update the product
    if (name) {
        foundProduct.name = name
    }
    if (price) {
        foundProduct.price = price
    }

    // send the updated product
    res.send(foundProduct)
})

// listening to incoming requests on his specified port
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})