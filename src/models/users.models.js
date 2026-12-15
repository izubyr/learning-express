import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

// find all the users
export const findAllUsers = async () => {
    const users = prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            // for password, its optional thou
            password: false
        }
    })

    return users
}

// find user by id
export const findUserByID = async (id) => {
    const user = await prisma.user.findUnique({
        where: {
            id: id
        }
    })
    return user
}

// find user by email
export const findUserByEmail = async (email) => {
    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    })
    return user
}

// create user
export const createUser = async (user) => {
    const newUser = await prisma.user.create({ date: user })

    return newUser
}

// update user
export const updateUserByID = async (id, user) => {
    const updatedUser = await prisma.user.update({
        where: {
            id: id
        },
        data: user
    })
    return updatedUser
}

// delete user
export const deleteUserByID = async (id) => {
    const deletedUser = await prisma.user.delete({
        where: {
            id: id
        }
    })
    return deletedUser
}
