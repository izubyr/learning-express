import bcrypt from "bcryptjs"
import { createUser, deleteUserByID, findAllUsers, findUserByID, updateUserByID } from "../models/users.models.js"

// get all users
export const getAllUsers = async (req, res) => {
    const users = await findAllUsers()

    res.send(users)
}

// get user by id
export const getUserByID = async (req, res) => {

    const { id } = req.params

    const user = await findUserByID(id)

    res.send(user)
}

// find user by email
export const getUserByEmail = async (req, res) => {

    const { email } = req.params

    const user = await findUserByID(email)

    res.send(user)
}

// add a new user
export const addUser = async (req, res) => {
    const user = req.body

    const SALT = process.env.SALT
    user.password = await bcrypt.hash(user.password, Number(SALT))

    const newUser = await createUser(user)

    res.send(newUser)
}

// updating a user
export const updateUser = async (req, res) => {
    const { id } = req.params
    const user = req.body

    const updatedUser = await updateUserByID(id, user)

    res.send(updatedUser)
}

// delete a user
export const removeUser = async (req, res) => {
    const { id } = req.params

    const removedUser = await deleteUserByID(id)

    res.send(removedUser)
}