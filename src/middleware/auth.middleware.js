import jwt from "jsonwebtoken"
export const authenticated = async (req, res, next) => {
    
    const header = req.headers.authorization

    if (!header || !header.startsWith("Bearer ")) {
        res.status(401).json({
            message: "Unauthorized access denied"
        })
    }

    const token = header.split(" ")[1]

    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded

        next()
    } catch (error) {
        return res.status(403).json({
            message: "Invalid token"
        })
    }
}