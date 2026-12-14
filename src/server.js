import express from 'express'
import { config } from 'dotenv'
import { logger } from './middleware/logger.js'
import productsRouter from './routes/product.js'

// load env variables
config()

// create a server
const app = express()

// middleware
app.use(express.json())
app.use(logger)

// define the port
const PORT = process.env.PORT 

if (!PORT) {
    console.error('Port not defined')
    process.exit(1)
    
}



// define the product router
app.use("/products", productsRouter)



// listening to incoming requests on his specified port
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})