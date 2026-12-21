import express from 'express'
import { config } from 'dotenv'
import { logger } from './middleware/logger.js'
import productsRouter from './routes/product.routes.js'
import userRouter from './routes/users.routes.js'
import authRouter from './routes/auth.route.js'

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

// register the endpoints
app.get('/', (req, res) => {

    // send a response
    res.send("Hello World!")
})

// check for server health
app.get('/health', (req, res) => {

    // send a response
    res.send("I am OK")
})



// define the product router
app.use("/products", productsRouter)


// define the users router
app.use("/users", userRouter)

// define the auth router
app.use("/auth", authRouter)



// listening to incoming requests on his specified port
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})