const userModel = require('../models/user.model')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')

async function registerController(req, res) {
    try {
        const { username, password } = req.body

        const isUserAlreadyExist = await userModel.findOne({ username })

        if (isUserAlreadyExist) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            username,
            password: hashedPassword
        })

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET
        )

        res.cookie("token", token)

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username
            },
        })
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message })
    }
}

async function loginController(req, res) {
    try {
        const { username, password } = req.body

        const user = await userModel.findOne({ username })

        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid password" })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET
        )

        res.cookie("token", token)

        return res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                username: user.username
            }
        })
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message })
    }
}

module.exports = {
    registerController,
    loginController
}
