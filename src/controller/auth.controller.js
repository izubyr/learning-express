import bcrypt from "bcryptjs"
import { createUser, findUserByEmail } from "../models/users.models"

// sign in a user
export const signin = async (req, res) => {
    const user = req.body

    if (!user.email || !user.password) {
        res.status(400).send("Email and Password are required")
    }

    const foundUser = await findUserByEmail(user.emial)

    if (!foundUser) {
        res.status(404).send("User not found")
    }

    const isMatch = await bcrypt.compare(user.password, foundUser.password)

    if (!isMatch) {
        res.status(401).send("Invalid password")
    }

    res.send("User logged in successfully")
}

// sign up a user
export const signup = async (req, res) => {
    const user = req.body

    if (!user.name || !user.email || !user.password) {
        res.status(400).send("All field are required")
    }

    const SALT = process.env.SALT
    user.password = await bcrypt.hash(user.password, Number(SALT))

    const newUser = await createUser(user)
    res.status(201).send(newUser)
}