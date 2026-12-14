import express from "express"



const PRODUCTS = [
    { id: 1, name: "system", price: 2000 },
    { id: 2, name: "phone", price: 1000 },
    { id: 3, name: "screen", price: 3000 }
]


// declare a router
const router = express.Router()

// get all products
router.get('/', (req, res) => {
    res.send(PRODUCTS)
})

// get product by id
router.get('/:id', (req, res) => {

    // extract id fro request parameters
    const { id } = req.params

    // find a product that matches teh request 
    const foundProduct = PRODUCTS.find((product) => product.id == id)

    // response
    res.send(foundProduct)
})

// register the endpoints
router.get('/', (req, res) => {

    // send a response
    res.send("Hello World!")
})

// check for server health
router.get('/health', (req, res) => {

    // send a response
    res.send("I am OK")
})

router.post('/', (req, res) => {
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
router.patch('/:id', (req, res) => {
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


export default router