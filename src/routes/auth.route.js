import express from "express"
import { signin, signup } from "../controller/auth.controller.js"

// declare a router
const router = express.Router()

// sign in route 
router.post("/signin", signin)

// sign up route
router.post("/signup", signup)

// export the routes
export default router