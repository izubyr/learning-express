const PRODUCTS = [
    { id: 1, name: "system", price: 2000 },
    { id: 2, name: "phone", price: 1000 },
    { id: 3, name: "screen", price: 3000 }
]

// get all products 
export const getAllProducts = (req, res) => {
    res.send(PRODUCTS)
}

// get product by ID
export const getProductByID = (req, res) => {

    // extract id fro request parameters
    const { id } = req.params

    // find a product that matches teh request 
    const foundProduct = PRODUCTS.find((product) => product.id == id)

    // response
    res.send(foundProduct)
}

// update a product by ID
export const updateProductByID = (req, res) => {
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
}

// add a new product
export const addNewProduct = (req, res) => {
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
}