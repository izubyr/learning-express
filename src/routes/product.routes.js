import express from "express"
import { addNewProduct, getAllProducts, getProductByID, updateProductByID } from "../controller/product.controller.js"
import { authenticated } from "../middleware/auth.middleware.js"





// declare a router
const router = express.Router()

// get all products
router.get('/', getAllProducts)

// get product by id
router.get('/:id', getProductByID)


// add new product
router.post('/', authenticated, addNewProduct)

// update a product by ID
router.patch('/:id', authenticated, updateProductByID)


export default router