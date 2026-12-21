import express from "express"
import { addUser, getAllUsers, getUserByID, removeUser, updateUser } from "../controller/users.controller.js"
import { authenticated } from "../middleware/auth.middleware.js"

// declare a router 
const router = express.Router()


// get all users
router.get('/', authenticated, getAllUsers)

// get user by id
router.get('/:id', getUserByID)


// add new user
router.post('/', authenticated, addUser)

// update a user 
router.patch('/:id', authenticated, updateUser)

// delete a user 
router.delete('/:id', authenticated, removeUser)


export default router