import express from "express"
import { addUser, getAllUsers, getUserByID, removeUser, updateUser } from "../controller/users.controller.js"

// declare a router 
const router = express.Router()


// get all users
router.get('/', getAllUsers)

// get user by id
router.get('/:id', getUserByID)


// add new user
router.post('/', addUser)

// update a user 
router.patch('/:id', updateUser)

// delete a user 
router.delete('/:id', removeUser)


export default router