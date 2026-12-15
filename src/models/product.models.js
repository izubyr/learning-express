import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export const getProducts = async () => {
    const products = await prisma.product.findMany()
    return products
}

export const createProduct = async (product) => {
    const newProduct = await prisma.product.create({
        data: product
    })

    return newProduct
}

export const findProductByID = async (id) => {
    const product = await prisma.product.findUnique({
        where: {
            id: id
        }
    })
    return product
}

export const updateProductByID = async (id, product) => {
    const updatedProduct = await prisma.product.update({
        where: {
            id: id
        },
        data: product
    })
    return updatedProduct
}