import { createProduct, findProductByID, getProducts, updateProductByID as updateProductByIDModel } from "../models/product.models.js"

const PRODUCTS = [
    { id: 1, name: "system", price: 2000 },
    { id: 2, name: "phone", price: 1000 },
    { id: 3, name: "screen", price: 3000 }
]

// get all products 
export const getAllProducts = async (req, res) => {
    // get the product 
    const product = await getProducts()
    // send back the product
    res.send(product)
}

// get product by ID
export const getProductByID = async (req, res) => {

    // extract id fro request parameters
    const { id } = req.params

    // find a product that matches teh request 
    const foundProduct = await findProductByID(Number(id))

    // response
    res.send(foundProduct)
}

// update a product by ID
export const updateProductByID = async (req, res) => {
    // get the id from request parameters
    const { id } = req.params

    // get the product from req.body
    const product = req.body

    // find a product that matches the requested id
    const updatedProduct = await updateProductByIDModel(Number(id), product)
    res.send(updatedProduct)


}

// add a new product
export const addNewProduct = async (req, res) => {
    // get product from request

    const product = req.body

    const newProduct = await createProduct(product)


    // send a response
    res.send(newProduct)
}